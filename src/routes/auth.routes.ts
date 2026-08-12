import { Router } from 'express';
import {
  login,
  me,
  refresh,
  validateToken,
} from '../controllers/auth.controller';
import { authMiddleware } from '../middleware/auth.middleware';

export const authRouter = Router();

authRouter.post('/login', login);
authRouter.post('/refresh', refresh);
authRouter.post('/validate', validateToken);
authRouter.get('/me', authMiddleware(), me);
