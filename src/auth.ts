/* eslint-disable no-console */
import NextAuth, { CredentialsSignin } from "next-auth";
import { authConfig } from "./auth.config";
import CredentialsProvider from "next-auth/providers/credentials";
import { postRequest } from "./core/http-service/http-service";
import { UserToken } from "./types/user.interface";
import {
  LoginEmailResponseNew,
  LoginMobileResponseNew,
  LoginRequest,
  LoginRequestEmailNew,
  LoginRequestMobile,
  LoginRequestMobileNew,
  LoginResponse,
} from "./types/auth/auth.types";
import { Problem } from "./types/http-errors.interface";
import { API_URL, USE_MOCK } from "./configs/global";
import { JWT } from "next-auth/jwt";
import {
  authenticateDemoAccount,
  DemoAccountError,
  parseDemoCredentials,
} from "./lib/demo-auth/accounts";

import {
  createMockEmailLoginResponse,
  createMockLegacyLoginResponse,
  createMockMobileLoginResponse,
  createMockRefreshResponse,
  isMockEmailLogin,
  isMockMobileLogin,
  MOCK_AUTH_INVALID_CREDENTIALS,
} from "./lib/mock/mockAuth";

declare module "next-auth" {
  interface User {
    accessToken: string;
    refreshToken?: string;
    expiresIn?: number;
    refreshExpiresIn?: number;
    demoAccount?: boolean;
  }
  interface Session {
    user: UserToken;
    accessToken: string;
    refreshToken?: string;
    expires: string;
    token?: UserToken;
    error?: "RefreshTokenError" | "TokenExpirationError";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    user: UserToken;
    accessToken: string;
    refreshToken?: string;
    accessTokenExpires?: number;
    refreshTokenExpires?: number;
    role?: string;
    error?: "RefreshTokenError";
    demoAccount?: boolean;
  }
}

export class AuthorizeError extends CredentialsSignin {
  problem: Problem;
  constructor(err: Problem) {
    super();
    this.problem = err;
  }
}

class DemoSignInError extends CredentialsSignin {
  constructor(code: "invalid" | "unavailable" | "try_later") {
    super();
    this.code = code;
  }
}

// ============================================================================
// CONFIGURATION
// ============================================================================
// Set TEST_MODE to true ONLY for local development testing
// MUST be false for production deployment!
const TEST_MODE = false; // process.env.NODE_ENV === "development" && false; // Set to true only when testing refresh flow

// Test mode timings (only apply when TEST_MODE is true)
const TEST_ACCESS_TOKEN_DURATION = 2 * 60; // 2 minutes
const TEST_REFRESH_TOKEN_DURATION = 10 * 60; // 10 minutes
const TEST_REFRESH_BUFFER = 30 * 1000; // 30 seconds

// Production defaults (used when API doesn't provide values)
const PROD_ACCESS_TOKEN_DURATION = 3600; // 1 hour
const PROD_REFRESH_TOKEN_DURATION = 30 * 24 * 60 * 60; // 30 days
const PROD_REFRESH_BUFFER = 5 * 60 * 1000; // 5 minutes before expiry

// Buffer before expiration to trigger proactive refresh
const REFRESH_BUFFER_MS = TEST_MODE ? TEST_REFRESH_BUFFER : PROD_REFRESH_BUFFER;

// Only show warning in development when test mode is explicitly enabled
if (TEST_MODE && process.env.NODE_ENV === "development") {
  console.warn("⚠️⚠️⚠️ AUTH TEST MODE ENABLED ⚠️⚠️⚠️");
  console.warn("Access tokens will expire in 2 minutes");
  console.warn("Refresh tokens will expire in 10 minutes");
  console.warn("Silent refresh triggers 30 seconds before expiry");
  console.warn("DO NOT DEPLOY WITH TEST_MODE = true!");
}
// ============================================================================

// Global refresh promise and tracking to prevent concurrent refresh attempts
let refreshPromise: Promise<JWT> | null = null;
let lastRefreshTime = 0;
const REFRESH_COOLDOWN_MS = 1000; // Don't allow refresh more than once per second

/**
 * Refresh the access token using the refresh token
 * Implements mutex pattern to prevent concurrent refresh attempts
 */
async function refreshAccessToken(token: JWT): Promise<JWT> {
  const isDev = process.env.NODE_ENV === "development";

  if (isDev) {
    console.log("🔄 REFRESH TOKEN FLOW STARTED");
  }

  // If a refresh is already in progress, wait for it and return its result
  if (refreshPromise) {
    if (isDev) {
      console.log("⏳ Refresh already in progress, waiting...");
    }
    const result = await refreshPromise;
    return result;
  }

  // Check cooldown period to prevent rapid successive refreshes
  const timeSinceLastRefresh = Date.now() - lastRefreshTime;
  if (timeSinceLastRefresh < REFRESH_COOLDOWN_MS && lastRefreshTime > 0) {
    if (isDev) {
      console.log(`🛑 Cooldown active: ${timeSinceLastRefresh}ms since last refresh`);
    }

    // If refresh is in progress, wait for it instead of returning potentially expired token
    if (refreshPromise) {
      return await refreshPromise;
    }

    return token;
  }

  // Start a new refresh operation
  refreshPromise = (async () => {
    try {
      lastRefreshTime = Date.now();

      // CRITICAL CHECK 1: Do we have a refresh token?
      if (!token.refreshToken) {
        console.error("❌ No refresh token available");
        throw new Error("No refresh token available");
      }

      // CRITICAL CHECK 2: Has the refresh token itself expired?
      if (token.refreshTokenExpires && Date.now() >= token.refreshTokenExpires) {
        console.error("❌ Refresh token expired");
        throw new Error("Refresh token expired");
      }

      if (isDev) {
        console.log("📡 Calling refresh token API...");
      }

      let response: {
        token: string;
        refreshToken: string;
        expiresIn: number;
        refreshExpiresIn?: number;
      };

      if (USE_MOCK) {
        if (isDev) {
          console.log("🧪 Mock refresh token");
        }
        response = createMockRefreshResponse();
      } else {
        // Use native fetch instead of postRequest to avoid browser-only APIs
        const refreshResponse = await fetch(
          `${API_URL}/auth/api/v1/auth/international-student/refresh-token`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              refreshToken: token.refreshToken,
            }),
          }
        );

        if (!refreshResponse.ok) {
          const errorText = await refreshResponse.text();
          console.error(`❌ Refresh API error: ${refreshResponse.status} - ${errorText}`);
          throw new Error(`Failed to refresh token: ${refreshResponse.status}`);
        }

        response = await refreshResponse.json();
      }

      if (isDev) {
        console.log(`✅ Token refreshed successfully (valid for ${response.expiresIn}s)`);
      }

      const now = Date.now();

      const refreshedToken: JWT = {
        ...token,
        accessToken: response?.token,
        refreshToken: response?.refreshToken ?? token.refreshToken,
        // Convert seconds to milliseconds and add to current time
        accessTokenExpires: now + response?.expiresIn * 1000,
        refreshTokenExpires: response?.refreshExpiresIn
          ? now + response?.refreshExpiresIn * 1000
          : token?.refreshTokenExpires,
        error: undefined,
      };

      return refreshedToken;
    } catch (error) {
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.error("❌ REFRESH TOKEN FLOW FAILED");
      console.error("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.error(`   Error: ${error instanceof Error ? error.message : error}`);
      console.error(`   Refresh token exists: ${!!token.refreshToken}`);
      if (token.refreshTokenExpires) {
        console.error(
          `   Refresh token expiry: ${new Date(token.refreshTokenExpires).toISOString()}`
        );
      }

      // Clear tokens when refresh fails to force re-authentication
      const clearedToken: JWT = {
        ...token,
        accessToken: "",
        refreshToken: undefined,
        accessTokenExpires: undefined,
        refreshTokenExpires: undefined,
        error: "RefreshTokenError" as const,
      };

      console.error("🔒 Tokens cleared - user will be logged out");

      return clearedToken;
    } finally {
      // Clear the refresh promise when done
      setTimeout(() => {
        refreshPromise = null;
        if (isDev) console.log("🔓 Refresh mutex released");
      }, 100);
    }
  })();

  return await refreshPromise;
}

export const {
  signIn,
  signOut,
  auth,
  handlers: { GET, POST },
} = NextAuth({
  ...authConfig,
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  providers: [
    ...(USE_MOCK ? [
      CredentialsProvider({
        id: "demo-email-credential",
        name: "F-Student demo",
        credentials: { email: {}, password: {} },
        async authorize(credential, request) {
          try {
            const { email, password } = parseDemoCredentials(credential.email, credential.password);
            const base = createMockEmailLoginResponse();
            if (isMockEmailLogin(email, password)) {
              return {
                id: "demo-seeded-student",
                sub: "demo-seeded-student",
                email: base.email,
                name: `${base.firstname} ${base.lastname}`,
                firstname: base.firstname,
                lastname: base.lastname,
                mobileNumber: base.mobileNumber,
                accessToken: base.token,
                expiresIn: base.expiresIn,
                demoAccount: true,
              };
            }
            const account = await authenticateDemoAccount(email, password, request.headers);
            const [firstname, ...rest] = account.display_name.split(" ");
            return {
              id: account.id,
              sub: account.id,
              email: account.email,
              name: account.display_name,
              firstname,
              lastname: rest.join(" "),
              mobileNumber: "",
              accessToken: base.token,
              expiresIn: base.expiresIn,
              demoAccount: true,
            };
          } catch (error) {
            const code = error instanceof DemoAccountError ? error.code : "unavailable";
            throw new DemoSignInError(code === "duplicate" ? "invalid" : code);
          }
        },
      }),
    ] : []),
    // Email Login (Legacy)
    CredentialsProvider({
      id: "email-credential",
      name: "credentials",
      credentials: {
        email: { label: "email", type: "text" },
        password: { label: "password", type: "text" },
      },
      async authorize(credential) {
        try {
          if (USE_MOCK) {
            if (
              !isMockEmailLogin(
                credential.email as string,
                credential.password as string
              )
            ) {
              throw new AuthorizeError(MOCK_AUTH_INVALID_CREDENTIALS);
            }
            const user = createMockLegacyLoginResponse();
            return {
              accessToken: user.accessToken.access_token,
              email: credential.email as string,
            };
          }

          const user = await postRequest<LoginRequest, LoginResponse>(
            `${API_URL}/auth/api/v1/auth/emailLogin`,
            {
              email: credential.email as string,
              password: credential.password as string,
            },
            undefined,
            true,
            true
          );

          return {
            accessToken: user.accessToken.access_token,
          };
        } catch (error: unknown) {
          if (error instanceof AuthorizeError) {
            throw error;
          }
          throw new AuthorizeError(error as Problem);
        }
      },
    }),

    // Mobile Login (Legacy)
    CredentialsProvider({
      id: "mobile-credential",
      name: "mobile",
      credentials: {
        telegramNumber: { label: "telegramNumber", type: "text" },
        password: { label: "password", type: "text" },
      },
      async authorize(credential) {
        try {
          if (USE_MOCK) {
            if (
              !isMockMobileLogin(
                credential.telegramNumber as string,
                credential.password as string
              )
            ) {
              throw new AuthorizeError(MOCK_AUTH_INVALID_CREDENTIALS);
            }
            const user = createMockLegacyLoginResponse();
            return {
              accessToken: user.accessToken.access_token,
            };
          }

          const user = await postRequest<LoginRequestMobile, LoginResponse>(
            `${API_URL}/auth/api/v1/auth/telegramLogin`,
            {
              telegramNumber: credential.telegramNumber as string,
              password: credential.password as string,
            },
            undefined,
            true,
            true
          );

          return {
            accessToken: user.accessToken.access_token,
          };
        } catch (error: unknown) {
          if (error instanceof AuthorizeError) {
            throw error;
          }
          throw new AuthorizeError(error as Problem);
        }
      },
    }),

    // International Email Login
    CredentialsProvider({
      id: "international-email-credential",
      name: "international-email",
      credentials: {
        email: { label: "email", type: "text" },
        password: { label: "password", type: "text" },
      },
      async authorize(credential) {
        try {
          if (USE_MOCK) {
            if (
              !isMockEmailLogin(
                credential.email as string,
                credential.password as string
              )
            ) {
              throw new AuthorizeError(MOCK_AUTH_INVALID_CREDENTIALS);
            }
            const user = createMockEmailLoginResponse();
            return {
              accessToken: user.token,
              ...user,
            };
          }

          const user = await postRequest<LoginRequestEmailNew, LoginEmailResponseNew>(
            `${API_URL}/auth/api/v1/auth/international-student/email/login`,
            {
              email: credential.email as string,
              password: credential.password as string,
            },
            undefined,
            true,
            true
          );

          return {
            accessToken: user.token,
            ...user,
          };
        } catch (error: unknown) {
          if (error instanceof AuthorizeError) {
            throw error;
          }
          throw new AuthorizeError(error as Problem);
        }
      },
    }),

    // International Mobile Login (Main one with refresh token)
    CredentialsProvider({
      id: "international-mobile-credential",
      name: "international-mobile",
      credentials: {
        mobileNumber: { label: "mobileNumber", type: "text" },
        regionMobileNumberId: {
          label: "regionMobileNumberId",
          type: "number",
        },
        password: { label: "password", type: "password" },
      },
      async authorize(credential) {
        try {
          if (USE_MOCK) {
            if (
              !isMockMobileLogin(
                credential.mobileNumber as string,
                credential.password as string
              )
            ) {
              throw new AuthorizeError(MOCK_AUTH_INVALID_CREDENTIALS);
            }
            const user = createMockMobileLoginResponse();
            return {
              ...user,
              accessToken: user.token,
              refreshToken: user.refreshToken,
              expiresIn: user.expiresIn,
              refreshExpiresIn: user.refreshExpiresIn,
              mobileNumber: (credential.mobileNumber as string) || user.mobileNumber,
            };
          }

          const user = await postRequest<LoginRequestMobileNew, LoginMobileResponseNew>(
            `${API_URL}/auth/api/v1/auth/international-student/phone-number/login`,
            {
              mobileNumber: credential.mobileNumber as string,
              regionMobileNumberId: credential.regionMobileNumberId
                ? Number(credential.regionMobileNumberId)
                : undefined,
              password: credential.password as string,
            },
            undefined,
            true,
            true
          );

          const userInfo: Partial<UserToken> = {
            mobileNumber: credential.mobileNumber as string,
          };

          return {
            accessToken: user?.token,
            refreshToken: user?.refreshToken,
            expiresIn: user?.expiresIn,
            refreshExpiresIn: user?.refreshExpiresIn,
            ...userInfo,
          };
        } catch (error: unknown) {
          if (error instanceof AuthorizeError) {
            throw error;
          }
          throw new AuthorizeError(error as Problem);
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      const isDev = process.env.NODE_ENV === "development";

      // Initial sign in
      if (user) {
        if (isDev) {
          console.log("🆕 Initial sign in");
        }

        const now = Date.now();

        token.demoAccount = user.demoAccount;
        token.accessToken = user?.accessToken;
        token.refreshToken = user?.refreshToken;

        // Determine token durations
        // TEST_MODE: Force test durations regardless of API values
        // PRODUCTION: Use API values, fall back to production defaults
        const accessTokenDuration = TEST_MODE
          ? TEST_ACCESS_TOKEN_DURATION
          : (user.expiresIn ?? PROD_ACCESS_TOKEN_DURATION);

        const refreshTokenDuration = TEST_MODE
          ? TEST_REFRESH_TOKEN_DURATION
          : (user.refreshExpiresIn ?? PROD_REFRESH_TOKEN_DURATION);

        // Convert seconds to milliseconds and add to current timestamp
        token.accessTokenExpires = now + accessTokenDuration * 1000;
        token.refreshTokenExpires = now + refreshTokenDuration * 1000;

        if (isDev) {
          console.log("🔑 Token setup complete:");
          console.log(
            `   Access expires: ${new Date(token.accessTokenExpires).toISOString()}`
          );
          console.log(
            `   Refresh expires: ${new Date(token.refreshTokenExpires).toISOString()}`
          );
        }

        if (TEST_MODE) {
          console.warn(
            "⚠️ TEST MODE: Access token expires in",
            Math.floor(accessTokenDuration / 60),
            "minutes"
          );
        }

        token.user = {
          ...user,
        } as unknown as UserToken;

        if ("email" in user) {
          token.email = (user as unknown as Record<string, unknown>).email as string;
        }

        return token;
      }

      // Demo bearer tokens are for mock endpoints only and never hit the live refresh API.
      if (token.demoAccount) {
        if (Date.now() >= (token.accessTokenExpires ?? 0)) {
          return { ...token, accessToken: "", error: "RefreshTokenError" as const };
        }
        return token;
      }

      // Subsequent calls - check if refresh needed
      const now = Date.now();
      const shouldRefresh = now >= (token.accessTokenExpires ?? 0) - REFRESH_BUFFER_MS;

      if (!shouldRefresh) {
        return token;
      }

      if (isDev) {
        const timeUntilExpiry = Math.floor(
          ((token.accessTokenExpires ?? 0) - now) / 1000
        );
        console.log(`♻️ Token refresh needed (expires in ${timeUntilExpiry}s)`);
      }

      return refreshAccessToken(token);
    },

    async session({ session, token }) {
      // If refresh failed and no access token, return minimal session with error
      if (token.error && !token.accessToken) {
        console.error("❌ Session invalid - no access token after refresh error");

        return {
          ...session,
          error: token.error,
          accessToken: "",
          refreshToken: "",
          user: {
            ...session.user,
            accessToken: "",
          },
        };
      }

      // Set error in session if refresh failed
      if (token.error) {
        session.error = token.error;
      }

      // Set accessToken and refreshToken
      session.accessToken = token.accessToken as string;
      session.refreshToken = token.refreshToken as string;

      // Set user token
      if (token.user) {
        session.token = token.user;
        session.user = {
          id: session.user?.id,
          emailVerified: session.user?.emailVerified,
          name: session.user?.name,
          image: session.user?.image,
          accessToken: token.accessToken as string,
          ...token.user,
          email: token.email || session.user?.email || "",
        };
      }

      // Set email if available
      if (token.email) {
        session.user.email = token.email as string;
      }

      return session;
    },
  },
});
