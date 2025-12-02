import { useCart } from '../store/hooks/useCart';

export default function Cart() {
  const { items, totalPrice, removeFromCart, updateQuantity, clearCart } =
    useCart();

  if (!items.length) {
    return <div>Корзина пуста</div>;
  }

  return (
    <div className="cart">
      <h1>Корзина</h1>
      {items.map((item) => (
        <div key={item.id} className="cart-item">
          <h3>{item.name}</h3>
          <p>Цена: {item.price} ₽</p>
          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) =>
              updateQuantity(item.id, Number(e.target.value))
            }
          />
          <p>Сумма: {(item.price * item.quantity).toFixed(2)} ₽</p>
          <button onClick={() => removeFromCart(item.id)}>Удалить</button>
        </div>
      ))}
      <h2>Итого: {totalPrice.toFixed(2)} ₽</h2>
      <button onClick={clearCart}>Очистить корзину</button>
    </div>
  );
}
