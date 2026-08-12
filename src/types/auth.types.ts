export interface AccessTokenPayload {
  sub: string;
  role: number;
  type: 'access';
  iat?: number;
  exp?: number;
}

export interface RefreshTokenPayload {
  sub: string;
  type: 'refresh';
  iat?: number;
  exp?: number;
}

export interface AuthUser {
  id: number;
  email: string;
  password: string;
  role: number;
}
