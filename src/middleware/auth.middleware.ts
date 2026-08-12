import type { Request, Response, NextFunction } from 'express';
import {
  extractTokenFromHeader,
  verifyAccessToken,
} from '../services/jwt.service';

export const authMiddleware = (allowedRoles: number[] = []) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const token = extractTokenFromHeader(req.headers.authorization);

    if (!token) {
      res.status(401).json({
        message: 'Authorization Bearer token is required',
      });
      return;
    }

    const decoded = verifyAccessToken(token);

    if (!decoded || decoded.type !== 'access') {
      res.status(401).json({
        message: 'Invalid or expired access token',
      });
      return;
    }

    if (
      allowedRoles.length > 0 &&
      !allowedRoles.includes(decoded.role)
    ) {
      res.status(403).json({
        message: 'Access denied',
      });
      return;
    }

    req.user = decoded;
    next();
  };
};
