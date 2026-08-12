import jwt, { type SignOptions } from 'jsonwebtoken';
import { envConfig } from '../config/env';
import type { AccessTokenPayload } from '../types/auth.types';

const baseOptions = {
  issuer: envConfig.JWT_ISSUER,
  audience: envConfig.JWT_AUDIENCE,
} as const;

export const generateAccessToken = (
  payload: Omit<AccessTokenPayload, 'iat' | 'exp'>,
): string => {
  return jwt.sign(payload, envConfig.JWT_SECRET, {
    ...baseOptions,
    expiresIn: envConfig.JWT_EXPIRES_IN,
    algorithm: 'HS256',
  } as SignOptions);
};

export const verifyAccessToken = (
  token: string,
): AccessTokenPayload | null => {
  try {
    return jwt.verify(token, envConfig.JWT_SECRET, {
      ...baseOptions,
      algorithms: ['HS256'],
    }) as AccessTokenPayload;
  } catch {
    return null;
  }
};

export const extractTokenFromHeader = (
  authHeader?: string,
): string | null => {
  if (!authHeader) return null;

  const [scheme, token] = authHeader.trim().split(/\s+/);

  if (scheme !== 'Bearer' || !token) {
    return null;
  }

  return token;
};

export const decodeToken = (token: string): AccessTokenPayload | null => {
  const decoded = jwt.decode(token);

  if (!decoded || typeof decoded !== 'object') {
    return null;
  }

  return decoded as AccessTokenPayload;
};

export const isTokenExpired = (token: string): boolean => {
  const decoded = decodeToken(token);

  if (!decoded?.exp) return true;

  return decoded.exp <= Math.floor(Date.now() / 1000);
};
