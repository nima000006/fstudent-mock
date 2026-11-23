/** Mock auth fixtures. Login credentials when NEXT_PUBLIC_USE_MOCK=true. */

import { MOCK_AUTH_CREDENTIALS } from "@/lib/mock/mockAuth";
import type {
  LoginResponse,
  LoginRequestMobile,
  LoginRequestEmailNew,
  LoginEmailResponseNew,
  LoginRequestMobileNew,
  LoginMobileResponseNew,
} from "../../auth.types";

export {
  MOCK_AUTH_CREDENTIALS,
  createMockEmailLoginResponse,
  createMockMobileLoginResponse,
  createMockLegacyLoginResponse,
} from "@/lib/mock/mockAuth";

export const LOGIN_REQUEST_EMAIL_NEW_MOCK: LoginRequestEmailNew = {
  email: MOCK_AUTH_CREDENTIALS.email,
  password: MOCK_AUTH_CREDENTIALS.password,
};

export const LOGIN_EMAIL_RESPONSE_NEW_MOCK: LoginEmailResponseNew = {
  token: "mock-access-token-student",
  expiresIn: 28800,
  refreshExpiresIn: 2592000,
  refreshToken: "mock-refresh-token-student",
  firstname: "Ali",
  lastname: "Mohammadi",
  middleName: null,
  mobileNumber: MOCK_AUTH_CREDENTIALS.mobileNumber,
  mobileNumberRegionCode: "+98",
  mobileNumberRegionId: MOCK_AUTH_CREDENTIALS.regionMobileNumberId,
  email: MOCK_AUTH_CREDENTIALS.email,
};

export const LOGIN_REQUEST_MOBILE_NEW_MOCK: LoginRequestMobileNew = {
  mobileNumber: MOCK_AUTH_CREDENTIALS.mobileNumber,
  regionMobileNumberId: MOCK_AUTH_CREDENTIALS.regionMobileNumberId,
  password: MOCK_AUTH_CREDENTIALS.password,
};

export const LOGIN_MOBILE_RESPONSE_NEW_MOCK: LoginMobileResponseNew = {
  ...LOGIN_EMAIL_RESPONSE_NEW_MOCK,
};

export const LOGIN_REQUEST_MOBILE_MOCK: LoginRequestMobile = {
  telegramNumber: MOCK_AUTH_CREDENTIALS.telegramNumber,
  password: MOCK_AUTH_CREDENTIALS.password,
};

export const LOGIN_RESPONSE_MOCK: LoginResponse = {
  completePrimaryInfo: true,
  accessToken: {
    access_token: "mock-access-token-student",
    expires_in: 28800,
    refresh_expires_in: 2592000,
    refresh_token: "mock-refresh-token-student",
    token_type: "Bearer",
    id_token: null,
    "not-before-policy": 0,
    session_state: "mock-session",
    scope: "openid profile",
    error: null,
    error_description: null,
    error_uri: null,
  },
};
