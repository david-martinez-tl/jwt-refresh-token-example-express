import type { Request, Response } from 'express';
import {
  findUserByCredentials,
  findUserById,
} from '../data/users';
import {
  generateAccessToken,
  verifyAccessToken,
} from '../services/jwt.service';
import {
  generateRefreshToken,
  verifyRefreshToken,
} from '../services/refreshToken.service';

export const login = (req: Request, res: Response): void => {
  const { email, password } = req.body ?? {};

  if (
    typeof email !== 'string' ||
    typeof password !== 'string' ||
    !email.trim() ||
    !password
  ) {
    res.status(400).json({
      message: 'email and password are required',
    });
    return;
  }

  const user = findUserByCredentials(email.trim(), password);

  if (!user) {
    res.status(401).json({
      message: 'Invalid credentials',
    });
    return;
  }

  // Deliberadamente NO se incluye email, nombre u otra información
  // identificable dentro del access token.
  const accessToken = generateAccessToken({
    sub: String(user.id),
    role: user.role,
    type: 'access',
  });

  const refreshToken = generateRefreshToken({
    sub: String(user.id),
    type: 'refresh',
  });

  res.json({
    tokenType: 'Bearer',
    accessToken,
    refreshToken,
    expiresIn: process.env.JWT_EXPIRES_IN ?? '15m',
  });
};

export const refresh = (req: Request, res: Response): void => {
  const { refreshToken } = req.body ?? {};

  if (typeof refreshToken !== 'string' || !refreshToken) {
    res.status(400).json({
      message: 'refreshToken is required',
    });
    return;
  }

  const decoded = verifyRefreshToken(refreshToken);

  if (!decoded) {
    res.status(401).json({
      message: 'Invalid or expired refresh token',
    });
    return;
  }

  const user = findUserById(Number(decoded.sub));

  if (!user) {
    res.status(401).json({
      message: 'User associated with refresh token was not found',
    });
    return;
  }

  const accessToken = generateAccessToken({
    sub: String(user.id),
    role: user.role,
    type: 'access',
  });

  const newRefreshToken = generateRefreshToken({
    sub: String(user.id),
    type: 'refresh',
  });

  res.json({
    tokenType: 'Bearer',
    accessToken,
    refreshToken: newRefreshToken,
    expiresIn: process.env.JWT_EXPIRES_IN ?? '15m',
  });
};

export const validateToken = (req: Request, res: Response): void => {
  const { token } = req.body ?? {};

  if (typeof token !== 'string' || !token) {
    res.status(400).json({
      valid: false,
      message: 'token is required',
    });
    return;
  }

  const payload = verifyAccessToken(token);

  if (!payload) {
    res.status(401).json({
      valid: false,
      message: 'Token signature is invalid or token is expired',
    });
    return;
  }

  res.json({
    valid: true,
    message: 'Token signature is valid',
    payload: {
      sub: payload.sub,
      role: payload.role,
      type: payload.type,
      expiresAt: payload.exp
        ? new Date(payload.exp * 1000).toISOString()
        : null,
    },
  });
};

export const me = (req: Request, res: Response): void => {
  res.json({
    authenticated: true,
    user: req.user,
  });
};
