import 'dotenv/config';

const required = (name: string): string => {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
};

export const envConfig = {
  PORT: Number(process.env.PORT ?? 3000),
  JWT_SECRET: required('JWT_SECRET'),
  JWT_REFRESH_SECRET: required('JWT_REFRESH_SECRET'),
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN ?? '15m',
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN ?? '7d',
  JWT_ISSUER: process.env.JWT_ISSUER ?? 'express-typescript-auth',
  JWT_AUDIENCE: process.env.JWT_AUDIENCE ?? 'auth-client',
};
