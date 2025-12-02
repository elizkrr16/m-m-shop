import { useEffect } from 'react';
import { useProducts } from '../store/hooks/useProducts';
import { useCart } from '../store/hooks/useCart';

export default function Products() {
  const {
    items,
    filter,
    sortBy,
    loading,
    error,
    setFilter,
    setSortBy,
    fetchProducts,
  } = useProducts();
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts();
  }, []);

  let visible = items.filter((p) =>
    p.name.toLowerCase().includes(filter.toLowerCase())
  );
  if (sortBy === 'price') {
    visible = [...visible].sort((a, b) => a.price - b.price);
  } else {
    visible = [...visible].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (loading) return <div>Загрузка товаров...</div>;
  if (error)
    return (
      <div>
        <p>Ошибка: {error}</p>
        <button onClick={fetchProducts}>Повторить</button>
      </div>
    );

  return (
    <div className="products">
      <h1>Каталог</h1>
      <div className="products-controls">
        <input
          placeholder="Поиск..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="name">По названию</option>
          <option value="price">По цене</option>
        </select>
      </div>

      <div className="products-grid">
        {visible.map((p) => (
          <div key={p.id} className="product-card">
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p>{p.price} ₽</p>
            <button
              onClick={() =>
                addToCart({
                  id: p.id,
                  name: p.name,
                  price: p.price,
                  quantity: 1,
                })
              }
            >
              В корзину
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
