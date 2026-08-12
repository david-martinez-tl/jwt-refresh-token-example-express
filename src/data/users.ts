import type { AuthUser } from '../types/auth.types';

export const users: AuthUser[] = [
  {
    id: 1,
    email: 'david@riwi.io',
    password: 'Password123!',
    role: 1,
  },
  {
    id: 2,
    email: 'deivis@riwi.io',
    password: 'Password123!',
    role: 2,
  },
];

export const findUserByCredentials = (
  email: string,
  password: string,
): AuthUser | undefined => {
  return users.find(
    (user) =>
      user.email.toLowerCase() === email.toLowerCase() &&
      user.password === password,
  );
};

export const findUserById = (id: number): AuthUser | undefined => {
  return users.find((user) => user.id === id);
};
