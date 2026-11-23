export interface User {
  token: string;
}

export interface UserToken {
  email: string;
  mobileNumber: string;
  sub: string;
  iat: number;
  exp: number;
  jti: string;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface UserSession extends UserToken {}
