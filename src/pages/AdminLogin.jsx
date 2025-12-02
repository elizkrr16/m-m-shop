// src/pages/AdminLogin.jsx
import { useState } from 'react';

function AdminLogin({ onLogin }) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = onLogin(login.trim(), password.trim());
    if (!ok) {
      setError('Неверный логин или пароль');
    } else {
      setError('');
    }
  };

  return (
    <main className="main admin-page">
      <section className="section">
        <h1 className="section-title">Вход для администратора</h1>

        <form className="admin-login-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="posts-input"
            placeholder="Логин"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
          />
          <input
            type="password"
            className="posts-input"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="btn-primary" type="submit">
            Войти
          </button>
          {error && <p className="posts-error">{error}</p>}
        </form>
      </section>
    </main>
  );
}

export default AdminLogin;
