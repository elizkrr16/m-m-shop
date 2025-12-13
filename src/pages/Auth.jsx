import { useMemo, useState } from 'react';
import { useAuth } from '../store/hooks/useAuth.js';

export default function Auth({ onSubmitAuth, onSuccess, onNavigate }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'forgot'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { login, signOut, isAuthenticated, user, role } = useAuth();

  const normalizedLogin = useMemo(
    () => String(email).trim().toLowerCase(),
    [email]
  );

  const isAdminCreds = normalizedLogin === 'admin' && password === '12345';

  const submitLogin = (e) => {
    e.preventDefault();

    if (!normalizedLogin || !password) return;

    const nextRole = isAdminCreds ? 'admin' : 'user';

    // ✅ Совместимость: если App.jsx всё ещё работает через onSubmitAuth — используем его,
    // иначе логинимся через Redux Toolkit (useAuth).
    if (typeof onSubmitAuth === 'function') {
      onSubmitAuth({ username: normalizedLogin, password, mode: 'login' });
    } else {
      login(normalizedLogin, nextRole);
    }

    onSuccess?.();
    onNavigate?.('/profile');

    setEmail('');
    setPassword('');
  };

  const renderContent = () => {
    if (isAuthenticated) {
      return (
        <div className="auth-page">
          <div className="auth-page__inner">
            <h1 className="auth-page__title">Аккаунт</h1>

            <div className="auth-form__field">
              <div className="auth-form__label">Пользователь</div>
              <div>{user}</div>
            </div>

            <div className="auth-form__field">
              <div className="auth-form__label">Роль</div>
              <div>{role}</div>
            </div>

            <div className="auth-actions">
              <button className="auth-form__submit" type="button" onClick={() => onNavigate?.('/profile')}>
                В кабинет
              </button>

              <button className="auth-form__submit auth-form__submit--secondary" type="button" onClick={signOut}>
                Выйти
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (mode === 'register') {
      return (
        <div className="auth-page">
          <div className="auth-page__inner">
            <h1 className="auth-page__title">Регистрация</h1>
            <p className="auth-form__hint">
              В этой версии проекта регистрация не реализована (можно добавить позже через Redux Toolkit thunk).
            </p>

            <button className="auth-form__submit" type="button" onClick={() => setMode('login')}>
              Вернуться ко входу
            </button>
          </div>
        </div>
      );
    }

    if (mode === 'forgot') {
      return (
        <div className="auth-page">
          <div className="auth-page__inner">
            <h1 className="auth-page__title">Восстановление</h1>
            <p className="auth-form__hint">
              В этой версии проекта восстановление пароля не реализовано (можно добавить позже).
            </p>

            <button className="auth-form__submit" type="button" onClick={() => setMode('login')}>
              Вернуться ко входу
            </button>
          </div>
        </div>
      );
    }

    // mode === 'login'
    return (
      <div className="auth-page">
        <div className="auth-page__inner">
          <h1 className="auth-page__title">Вход</h1>

          <form className="auth-form" onSubmit={submitLogin}>
            <div className="auth-form__field">
              <label className="auth-form__label">E-mail</label>
              <input
                className="auth-form__input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@example.com (или admin)"
                autoComplete="username"
              />
            </div>

            <div className="auth-form__field">
              <label className="auth-form__label">Пароль</label>
              <input
                className="auth-form__input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Введите пароль"
                autoComplete="current-password"
              />
            </div>

            <div className="auth-form__hint">
              Для входа в админку: логин <b>admin</b>, пароль 12345.
            </div>

            <button className="auth-form__submit" type="submit" disabled={!normalizedLogin || !password}>
              Войти
            </button>

            <div className="auth-form__links">
              <button className="auth-form__link" type="button" onClick={() => setMode('register')}>
                Регистрация
              </button>
              <button className="auth-form__link" type="button" onClick={() => setMode('forgot')}>
                Забыли пароль?
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return renderContent();
}
