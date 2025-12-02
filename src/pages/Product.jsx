import { allProducts } from '../data/products';

function Product({ productId, onNavigate, wishlist, onToggleWishlist }) {
  const product = allProducts.find((p) => p.id === productId);

  if (!product) {
    return (
      <main className="main">
        <div className="error-page">
          <h1>Товар не найден</h1>
          <button onClick={() => onNavigate('/catalog')} className="btn-primary">
            Вернуться в каталог
          </button>
        </div>
      </main>
    );
  }

  const isWishlisted = wishlist.includes(product.id);

  return (
    <main className="main product-page">
      <section className="section product-section">
        <button onClick={() => onNavigate('/catalog')} className="back-btn">
          ← Вернуться
        </button>

        <div className="product-detail">
          <div className="product-detail-image">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="product-detail-info">
            <h1>{product.name}</h1>
            <p className="product-detail-price">{product.price.toLocaleString()} ₽</p>
            <p className="product-detail-description">{product.description}</p>

            <div className="product-detail-actions">
              <button className="btn-primary btn-primary--large">
                Добавить в корзину
              </button>
              <button
                className={`btn-wishlist ${isWishlisted ? 'active' : ''}`}
                onClick={() => onToggleWishlist(product.id)}
              >
                {isWishlisted ? '♥ В избранном' : '♡ Добавить в избранное'}
              </button>
            </div>

            <div className="product-detail-info-box">
              <h3>Описание</h3>
              <p>
                Высокое качество материала, премиум пошив. Доступны размеры XS-XXL.
                Быстрая доставка по России.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Product;
