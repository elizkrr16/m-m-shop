function Profile({ user, onNavigate }) {
  if (!user) {
    return (
      <main className="main">
        <section className="section">
          <h1 className="section-title">Личный кабинет</h1>
          <p className="posts-status">Вы не авторизованы.</p>
          <button
            className="btn-primary"
            type="button"
            onClick={() => onNavigate('/auth')}
          >
            Перейти к авторизации
          </button>
        </section>
      </main>
    );
  }

  const isAdmin = user.role === 'admin';

  return (
    <main className="main">
      <section className="section">
        <h1 className="section-title">Личный кабинет</h1>

        {isAdmin && (
          <div className="admin-badge">
            Вы вошли как <strong>администратор</strong>
          </div>
        )}

        <div className="profile-info">
          <p>
            <strong>Имя пользователя:</strong> {user.username}
          </p>
          <p>
            <strong>Статус:</strong>{' '}
            {isAdmin ? 'Администратор' : 'Пользователь'}
          </p>
        </div>

        {isAdmin && (
          <button
            className="btn-primary btn-primary--large"
            type="button"
            onClick={() => onNavigate('/admin')}
          >
            Перейти в панель администратора
          </button>
        )}
      </section>
    </main>
  );
}

export default Profile;
