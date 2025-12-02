import React from "react";

export default function Profile({ user, onNavigate }) {
  if (!user) {
    return (
      <main className="page">
        <div className="profile profile--empty">
          <h1 className="profile__title">Личный кабинет</h1>
          <p>Пожалуйста, войдите в аккаунт.</p>
          <button
            className="btn-primary"
            onClick={() => onNavigate("/auth")}
          >
            Войти
          </button>
        </div>
      </main>
    );
  }

  const isAdmin = user.role === "admin";

  return (
    <main className="page">
      <div className="profile">
        <div className="profile__header">
          <h1 className="profile__title">Личный кабинет</h1>
        </div>

        <div className="profile__layout">
          <section className="profile__main">
            <div className="info-card">
              <h2 className="info-card__title">Данные аккаунта</h2>

              <p className="info-card__row">
                <span className="info-card__label">Имя:</span>{" "}
                <span>{user.username}</span>
              </p>

              <p className="info-card__row">
                <span className="info-card__label">Статус:</span>{" "}
                <span>{isAdmin ? "Администратор" : "Пользователь"}</span>
              </p>
            </div>

            {isAdmin && (
              <div className="admin-badge">
                Вы вошли как <strong>администратор</strong>
              </div>
            )}

            <div className="profile__actions">
              {isAdmin && (
                <button
                  className="btn-primary btn-primary--large"
                  onClick={() => onNavigate("/admin")}
                >
                  Перейти в панель администратора
                </button>
              )}

              <button
                className="btn-secondary"
                onClick={() => onNavigate("/auth")}
              >
                Выход
              </button>
            </div>
          </section>

          <aside className="profile__sidebar">
            <h2 className="profile__subtitle">Основная информация</h2>
            <button className="profile__link profile__link--active">
              Мои заказы
            </button>
            <button
              className="profile__link"
              onClick={() => onNavigate("/auth")}
            >
              Выход
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}
