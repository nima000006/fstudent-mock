export const API_URL = process.env.NEXT_PUBLIC_API_URL;
export const IS_DEVELOPMENT = process.env.NODE_ENV === "development";
export const IS_PRODUCTION = process.env.NODE_ENV === "production";
/** When true, option/list APIs return local mock fixtures instead of calling the gateway. */
export const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === "true";

export const port = process.env.PORT || 3000;
export const host = process.env.PROJECT_PRODUCTION_URL
  ? `https://${process.env.PROJECT_PRODUCTION_URL}`
  : `http://localhost:${port}`;

export const OTP_EXPIRATION_TIME = 1000 * 60 * 3;
