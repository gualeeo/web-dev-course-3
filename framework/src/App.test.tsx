import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';

describe('Форма регистрации (React)', () => {
  beforeEach(() => {
    cleanup();
    localStorage.clear();
  });

  it('отрисовывает заголовок, поля формы и кнопку отправки', () => {
    render(<App />);

    expect(screen.getByText('Страница регистрации')).toBeInTheDocument();
    expect(screen.getByLabelText('Имя пользователя')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Придумайте пароль')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Создать аккаунт' })
    ).toBeInTheDocument();
  });

  it('показывает ошибки валидации при отправке пустой формы', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Создать аккаунт' }));

    expect(screen.getByText('Введите имя (от 2 символов)')).toBeInTheDocument();
    expect(screen.getByText('Введите корректный email')).toBeInTheDocument();
    expect(screen.getByText('Пароль от 6 символов')).toBeInTheDocument();
  });

  it('показывает ошибку, если email уже занят', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Имя пользователя'), 'Дарья');
    await user.type(screen.getByLabelText('Email'), 'admin@mail.ru');
    await user.type(screen.getByLabelText('Придумайте пароль'), '123456');
    await user.click(screen.getByRole('button', { name: 'Создать аккаунт' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Этот email уже занят');
  });

  it('успешно регистрирует пользователя при корректных данных', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Имя пользователя'), 'Дарья');
    await user.type(screen.getByLabelText('Email'), 'daria@mail.ru');
    await user.type(screen.getByLabelText('Придумайте пароль'), '123456');
    await user.click(screen.getByRole('button', { name: 'Создать аккаунт' }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Аккаунт для Дарья (daria@mail.ru) успешно создан!'
    );
  });
});
