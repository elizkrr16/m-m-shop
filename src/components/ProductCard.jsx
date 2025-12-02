function ProductCard({ product, onClickProduct, isWishlisted, onToggleWishlist }) {
  return (
    <article className="product-card">
      <div
        className="product-image"
        style={{ backgroundImage: `url(${product.image})` }}
      />
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">{product.price.toLocaleString()} ₽</p>
      </div>
      <button
        className={`favorite ${isWishlisted ? 'favorite--active' : ''}`}
        onClick={() => onToggleWishlist(product.id)}
        aria-label="Добавить в избранное"
      >
        {isWishlisted ? '♥' : '♡'}
      </button>
      <button
        className="product-card-btn"
        onClick={() => onClickProduct(product.id)}
      >
        Подробнее
      </button>
    </article>
  );
}

export default ProductCard;
