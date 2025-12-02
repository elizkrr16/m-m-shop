import { useState } from "react";

export default function Auth({ onSubmitAuth, user }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!onSubmitAuth) return;
    onSubmitAuth({ username: email, password, mode: "login" });
  };

  return (
    <main className="page auth-page">
      <div className="auth-page__inner">
        <h1 className="auth-page__title">Вход</h1>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="auth-form__field">
            <span className="auth-form__label">E-mail</span>
            <input
              className="auth-form__input"
              type="text"
              placeholder="Введите E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label className="auth-form__field">
            <span className="auth-form__label">Пароль</span>
            <input
              className="auth-form__input"
              type="password"
              placeholder="Введите пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          <button className="auth-form__submit" type="submit">
            Войти
          </button>

          <button
            type="button"
            className="auth-form__link"
            onClick={() => {
              setEmail("");
              setPassword("");
            }}
          >
            Регистрация / Забыли пароль?
          </button>
        </form>
      </div>
    </main>
  );
}
