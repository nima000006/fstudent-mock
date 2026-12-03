import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { auth } from "./auth";

// Different locales
const locales = ["en", "tr", "kr", "fa", "ar"];

// Public routes
const publicRoutes = [
  "/",
  "/login",
  "/register",
  "/branches",
  "/study-finder",
  "/about",
  "/forget-password",
];

// Routes that user should not see when logged in
const restrictedAuthenticatedRoutes = ["/login", "/register", "/forget-password"];

// Create the internationalization middleware
const intlMiddleware = createMiddleware(routing);

// Middleware function
export default async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Check if the pathname includes a locale prefix
  const localePrefix = locales.find((locale) => pathname.startsWith(`/${locale}`));
  const cleanPathname = localePrefix
    ? pathname.replace(`/${localePrefix}`, "") || "/"
    : pathname;

  // Check if the route is public or a subpath of a public route
  const isPublicRoute = publicRoutes.some(
    (route) => cleanPathname === route || cleanPathname.startsWith(`${route}/`)
  );

  const session = await auth();

  // Add detailed logging for session state
  // if (process.env.NODE_ENV === "development") {
  //   console.log("🔒 MIDDLEWARE CHECK:", {
  //     pathname,
  //     cleanPathname,
  //     isPublicRoute,
  //     hasSession: !!session,
  //     sessionError: session?.error,
  //     sessionExpires: session?.expires,
  //     hasAccessToken: !!session?.accessToken,
  //     hasRefreshToken: !!session?.refreshToken,
  //   });
  // }

  // Check if session has refresh token error
  if (session?.error === "RefreshTokenError") {
    // Prevent redirect loop - if already on login page, just continue without redirect
    if (cleanPathname === "/login") {
      // if (process.env.NODE_ENV === "development") {
      //   console.log("🔓 Already on login page, allowing access");
      // }
      // Clear cookies and allow access to login page
      const response = intlMiddleware(req);

      // Delete all auth cookies including chunked ones
      const cookiesToDelete = [
        "authjs.session-token",
        "__Secure-authjs.session-token",
        "authjs.csrf-token",
        "__Secure-authjs.csrf-token",
        "authjs.callback-url",
        "__Secure-authjs.callback-url",
      ];

      // Also delete chunked cookies (0-9 chunks should be enough)
      for (let i = 0; i < 10; i++) {
        cookiesToDelete.push(`authjs.session-token.${i}`);
        cookiesToDelete.push(`__Secure-authjs.session-token.${i}`);
      }

      cookiesToDelete.forEach((cookieName) => {
        response.cookies.delete(cookieName);
      });

      return response;
    }

    // eslint-disable-next-line no-console
    // console.log(
    //   "❌ Refresh token error detected, clearing session and redirecting to login"
    // );

    const loginUrl = localePrefix
      ? `/${localePrefix}/login?error=session_expired`
      : "/login?error=session_expired";

    const response = NextResponse.redirect(new URL(loginUrl, req.nextUrl));

    // Delete all auth-related cookies including chunked ones
    const cookiesToDelete = [
      "authjs.session-token",
      "__Secure-authjs.session-token",
      "authjs.csrf-token",
      "__Secure-authjs.csrf-token",
      "authjs.callback-url",
      "__Secure-authjs.callback-url",
    ];

    // Also delete chunked cookies (0-9 chunks should be enough)
    for (let i = 0; i < 10; i++) {
      cookiesToDelete.push(`authjs.session-token.${i}`);
      cookiesToDelete.push(`__Secure-authjs.session-token.${i}`);
    }

    cookiesToDelete.forEach((cookieName) => {
      response.cookies.delete(cookieName);
    });

    // console.log(
    //   "🧹 Cleared all auth cookies (including chunked), redirecting to:",
    //   loginUrl
    // );
    return response;
  }

  // Check if token is expired
  const isExpired = session?.expires
    ? Math.floor(Date.now() / 1000) >
      Math.floor(new Date(session.expires).getTime() / 1000)
    : !session;

  const isLoggedIn = !!session && !isExpired && !session.error;

  // if (process.env.NODE_ENV === "development") {
  //   console.log("🔐 AUTH STATUS:", {
  //     isLoggedIn,
  //     isExpired,
  //     hasSessionError: !!session?.error,
  //     sessionError: session?.error,
  //   });
  // }

  // If logged in, prevent access to restricted routes (login/register)
  if (isLoggedIn && restrictedAuthenticatedRoutes.includes(cleanPathname)) {
    const redirectUrl = localePrefix ? `/${localePrefix}/profile` : "/profile";
    return NextResponse.redirect(new URL(redirectUrl, req.nextUrl));
  }

  // If it's a public route, apply the intl middleware
  if (isPublicRoute) {
    return intlMiddleware(req);
  }

  // If not logged in, redirect to login
  if (!isLoggedIn) {
    const loginUrl = localePrefix
      ? `/${localePrefix}/login?r=redirect`
      : "/login?r=redirect";
    return NextResponse.redirect(new URL(loginUrl, req.nextUrl));
  }

  // Apply internationalization for authenticated users
  return intlMiddleware(req);
}

// Config to match all necessary routes
export const config = {
  runtime: "nodejs",
  matcher: ["/((?!_next|_vercel|.*\\..*|api).*)"], // Match all pages except internal/asset paths
};
