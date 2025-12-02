import { useState } from 'react';

function Auth({ onSubmitAuth, user }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Заполните логин и пароль');
      return;
    }
    setError('');
    onSubmitAuth({ username: username.trim(), password: password.trim(), mode });
  };

  return (
    <main className="main">
      <section className="section">
        <h1 className="section-title">
          {mode === 'login' ? 'Вход' : 'Регистрация'}
        </h1>

        {user && (
          <p className="posts-status">
            Вы уже вошли как {user.username} ({user.role})
          </p>
        )}

        <div className="auth-tabs">
          <button
            type="button"
            className={`filter-btn ${mode === 'login' ? 'active' : ''}`}
            onClick={() => setMode('login')}
          >
            Вход
          </button>
          <button
            type="button"
            className={`filter-btn ${mode === 'register' ? 'active' : ''}`}
            onClick={() => setMode('register')}
          >
            Регистрация
          </button>
        </div>

        <form className="admin-login-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="posts-input"
            placeholder="Логин"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            className="posts-input"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="btn-primary" type="submit">
            {mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
          </button>
          {error && <p className="posts-error">{error}</p>}
        </form>
      </section>
    </main>
  );
}

export default Auth;
