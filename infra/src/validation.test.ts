import { describe, expect, it } from 'vitest';
import { checkEmail, checkName, checkPass, isEmailTaken } from './validation';

describe('checkName', () => {
  it('принимает имя от 2 символов', () => {
    expect(checkName('Дарья')).toBe(true);
    expect(checkName('  Ян  ')).toBe(true);
  });

  it('отклоняет пустое или слишком короткое имя', () => {
    expect(checkName('')).toBe(false);
    expect(checkName('А')).toBe(false);
  });
});

describe('checkEmail', () => {
  it('принимает корректный email', () => {
    expect(checkEmail('user@mail.ru')).toBe(true);
  });

  it('отклоняет некорректный email', () => {
    expect(checkEmail('user@')).toBe(false);
    expect(checkEmail('usermail.ru')).toBe(false);
  });
});

describe('checkPass', () => {
  it('принимает пароль от 6 символов', () => {
    expect(checkPass('123456')).toBe(true);
  });

  it('отклоняет пароль короче 6 символов', () => {
    expect(checkPass('12345')).toBe(false);
  });
});

describe('isEmailTaken', () => {
  it('определяет занятый email независимо от регистра', () => {
    expect(isEmailTaken('admin@mail.ru')).toBe(true);
    expect(isEmailTaken('ADMIN@MAIL.RU')).toBe(true);
    expect(isEmailTaken('free@mail.ru')).toBe(false);
  });
});
