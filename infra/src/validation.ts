export interface SavedUser {
  name: string;
  email: string;
}

export const TAKEN_EMAIL = 'admin@mail.ru';

export const checkName = (val: string): boolean => val.trim().length >= 2;

export const checkEmail = (val: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

export const checkPass = (val: string): boolean => val.length >= 6;

export const isEmailTaken = (email: string): boolean =>
  email.trim().toLowerCase() === TAKEN_EMAIL;
