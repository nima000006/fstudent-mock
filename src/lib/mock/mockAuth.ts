import type {
  LoginEmailResponseNew,
  LoginMobileResponseNew,
  LoginResponse,
} from "@/types/auth/auth.types";

/** Local mock login credentials (enabled when NEXT_PUBLIC_USE_MOCK=true). */
export const MOCK_AUTH_CREDENTIALS = {
  email: "student@example.com",
  password: "Mock@1234",
  /** Digits only, no leading 0 (matches login form normalize). */
  mobileNumber: "9123456789",
  /** Also accepted for legacy telegram login. */
  telegramNumber: "09123456789",
  regionMobileNumberId: 10,
} as const;

const MOCK_ACCESS_TOKEN = "mock-access-token-student";
const MOCK_REFRESH_TOKEN = "mock-refresh-token-student";

/** Token lifetimes in seconds (long enough for local browsing). */
export const MOCK_TOKEN_EXPIRES_IN = 60 * 60 * 8; // 8 hours
export const MOCK_REFRESH_EXPIRES_IN = 60 * 60 * 24 * 30; // 30 days

export const isMockEmailLogin = (email?: string, password?: string): boolean =>
  email === MOCK_AUTH_CREDENTIALS.email && password === MOCK_AUTH_CREDENTIALS.password;

export const isMockMobileLogin = (
  mobileNumber?: string,
  password?: string
): boolean => {
  const normalized = mobileNumber?.startsWith("0")
    ? mobileNumber.slice(1)
    : mobileNumber;
  return (
    (normalized === MOCK_AUTH_CREDENTIALS.mobileNumber ||
      mobileNumber === MOCK_AUTH_CREDENTIALS.telegramNumber) &&
    password === MOCK_AUTH_CREDENTIALS.password
  );
};

export const createMockEmailLoginResponse = (): LoginEmailResponseNew => ({
  token: MOCK_ACCESS_TOKEN,
  expiresIn: MOCK_TOKEN_EXPIRES_IN,
  refreshExpiresIn: MOCK_REFRESH_EXPIRES_IN,
  refreshToken: MOCK_REFRESH_TOKEN,
  firstname: "Ali",
  lastname: "Mohammadi",
  middleName: null,
  mobileNumber: MOCK_AUTH_CREDENTIALS.mobileNumber,
  mobileNumberRegionCode: "+98",
  mobileNumberRegionId: MOCK_AUTH_CREDENTIALS.regionMobileNumberId,
  email: MOCK_AUTH_CREDENTIALS.email,
});

export const createMockMobileLoginResponse = (): LoginMobileResponseNew => ({
  token: MOCK_ACCESS_TOKEN,
  expiresIn: MOCK_TOKEN_EXPIRES_IN,
  refreshExpiresIn: MOCK_REFRESH_EXPIRES_IN,
  refreshToken: MOCK_REFRESH_TOKEN,
  firstname: "Ali",
  lastname: "Mohammadi",
  middleName: null,
  mobileNumber: MOCK_AUTH_CREDENTIALS.mobileNumber,
  mobileNumberRegionCode: "+98",
  mobileNumberRegionId: MOCK_AUTH_CREDENTIALS.regionMobileNumberId,
  email: MOCK_AUTH_CREDENTIALS.email,
});

export const createMockLegacyLoginResponse = (): LoginResponse => ({
  completePrimaryInfo: true,
  accessToken: {
    access_token: MOCK_ACCESS_TOKEN,
    expires_in: MOCK_TOKEN_EXPIRES_IN,
    refresh_expires_in: MOCK_REFRESH_EXPIRES_IN,
    refresh_token: MOCK_REFRESH_TOKEN,
    token_type: "Bearer",
    id_token: null,
    "not-before-policy": 0,
    session_state: "mock-session",
    scope: "openid profile",
    error: null,
    error_description: null,
    error_uri: null,
  },
});

export const createMockRefreshResponse = () => ({
  token: `${MOCK_ACCESS_TOKEN}-refreshed`,
  refreshToken: MOCK_REFRESH_TOKEN,
  expiresIn: MOCK_TOKEN_EXPIRES_IN,
  refreshExpiresIn: MOCK_REFRESH_EXPIRES_IN,
});

export const MOCK_AUTH_INVALID_CREDENTIALS = {
  title: "Unauthorized",
  status: 401,
  message: "invalid_credentials",
};
