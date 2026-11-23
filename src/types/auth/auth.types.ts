export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  completePrimaryInfo: boolean;
  accessToken: {
    access_token: string;
    expires_in: number;
    refresh_expires_in: number;
    refresh_token: string;
    token_type: string;
    id_token: null;
    "not-before-policy": number;
    session_state: string;
    scope: string;
    error: null;
    error_description: null;
    error_uri: null;
  };
};

export type LoginRequestMobile = {
  telegramNumber: string;
  password: string;
};

// ----------------------
// ایمیل (جدید)
export type LoginRequestEmailNew = {
  email: string;
  password: string;
};

export type LoginEmailResponseNew = {
  token: string;
  expiresIn: number;
  refreshExpiresIn: number;
  refreshToken: string;
  firstname: string;
  lastname: string;
  middleName: null;
  mobileNumber: string;
  mobileNumberRegionCode: string;
  mobileNumberRegionId: number;
  email: string;
};

// ----------------------
// موبایل (جدید)
export type LoginRequestMobileNew = {
  mobileNumber: string;
  regionMobileNumberId?: number;
  password: string;
};

export type LoginMobileResponseNew = {
  token: string;
  expiresIn: number;
  refreshExpiresIn: number;
  refreshToken: string;
  firstname: string;
  lastname: string;
  middleName: null;
  mobileNumber: string;
  mobileNumberRegionCode: string;
  mobileNumberRegionId: number;
  email: string;
};
