import { SubmitEvent, useEffect, useState } from 'react';
import { Button } from './Button';
import { InputField } from './InputField';

interface SavedUser {
  name: string;
  email: string;
}

const TAKEN_EMAIL = 'admin@mail.ru';

const checkName = (val: string): boolean => val.trim().length >= 2;
const checkEmail = (val: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
const checkPass = (val: string): boolean => val.length >= 6;

export function RegisterForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [status, setStatus] = useState<{
    text: string;
    type: 'success' | 'fail' | '';
  }>({ text: '', type: '' });

  useEffect(() => {
    const raw = localStorage.getItem('registered_user');
    if (raw) {
      const saved: SavedUser = JSON.parse(raw);
      setName(saved.name);
      setEmail(saved.email);
    }
  }, []);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ text: '', type: '' });

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    const nextErrors = {
      name: checkName(trimmedName) ? '' : 'Введите имя (от 2 символов)',
      email: checkEmail(trimmedEmail) ? '' : 'Введите корректный email',
      password: checkPass(password) ? '' : 'Пароль от 6 символов',
    };

    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email || nextErrors.password) {
      return;
    }

    if (trimmedEmail.toLowerCase() === TAKEN_EMAIL) {
      setStatus({ text: 'Этот email уже занят', type: 'fail' });
      setErrors((prev) => ({ ...prev, email: 'Email уже используется' }));
      return;
    }

    if (remember) {
      localStorage.setItem(
        'registered_user',
        JSON.stringify({ name: trimmedName, email: trimmedEmail })
      );
    } else {
      localStorage.removeItem('registered_user');
    }

    setStatus({
      text: `Аккаунт для ${trimmedName} (${trimmedEmail}) успешно создан!`,
      type: 'success',
    });
    setPassword('');
  };

  return (
    <div className="card">
      <h1>Регистрация</h1>

      <Button type="button" variant="social">
        Регистрация через ВКонтакте
      </Button>
      <Button type="button" variant="social">
        Регистрация через MAX
      </Button>

      <div className="divider">или</div>

      <form id="register-form" onSubmit={handleSubmit} noValidate>
        <InputField
          id="username"
          type="text"
          label="Имя пользователя"
          placeholder="Иван Иванов"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
          required
        />

        <InputField
          id="email"
          type="email"
          label="Email"
          placeholder="user@mail.ru"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          required
        />

        <InputField
          id="password"
          type="password"
          label="Придумайте пароль"
          placeholder="Минимум 6 символов"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          required
        />

        <label className="checkbox" htmlFor="agree">
          <input
            type="checkbox"
            id="agree"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          Запомнить меня
        </label>

        {status.text && (
          <div id="status" className={`status ${status.type}`} role="alert">
            {status.text}
          </div>
        )}

        <Button type="submit" id="submit-btn" variant="primary">
          Создать аккаунт
        </Button>
      </form>
    </div>
  );
}
