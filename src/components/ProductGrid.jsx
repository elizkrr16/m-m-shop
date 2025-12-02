import ProductCard from './ProductCard';

function ProductGrid({ products, onClickProduct, wishlist, onToggleWishlist }) {
  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onClickProduct={onClickProduct}
          isWishlisted={wishlist.includes(product.id)}
          onToggleWishlist={onToggleWishlist}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
