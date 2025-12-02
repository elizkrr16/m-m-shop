import { useAuth } from '../store/hooks/useAuth';
import { useCart } from '../store/hooks/useCart';

export default function Profile({ onGoAdmin }) {
  const { user, isAuthenticated, logout } = useAuth();
  const { totalPrice } = useCart();

  if (!isAuthenticated || !user) {
    return <div>Пожалуйста, авторизуйтесь</div>;
  }

  const isAdmin = user.role === 'admin';

  return (
    <div className="profile">
      <h1>Личный кабинет</h1>
      <p><strong>Имя:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p>
        <strong>Статус:</strong> {isAdmin ? 'Администратор' : 'Пользователь'}
      </p>
      <p>
        <strong>Сумма в корзине:</strong> {totalPrice.toFixed(2)} ₽
      </p>

      {isAdmin && (
        <button onClick={onGoAdmin}>
          Перейти в панель администратора
        </button>
      )}

      <button onClick={logout}>Выйти</button>
    </div>
  );
}
