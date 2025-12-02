import ProductGrid from '../components/ProductGrid';
import { allProducts } from '../data/products';

function Wishlist({ wishlist, onSelectProduct, onToggleWishlist, onNavigate }) {
  const wishlistProducts = allProducts.filter((p) => wishlist.includes(p.id));

  return (
    <main className="main">
      <section className="section">
        <h1 className="section-title">Избранное</h1>

        {wishlistProducts.length === 0 ? (
          <div className="empty-state">
            <p>Список избранного пуст</p>
            <button onClick={() => onNavigate('/catalog')} className="btn-primary">
              Перейти в каталог
            </button>
          </div>
        ) : (
          <>
            <p className="wishlist-count">
              В избранном {wishlistProducts.length} товар{wishlistProducts.length > 1 ? 'ов' : 'а'}
            </p>
            <ProductGrid
              products={wishlistProducts}
              onClickProduct={onSelectProduct}
              wishlist={wishlist}
              onToggleWishlist={onToggleWishlist}
            />
          </>
        )}
      </section>
    </main>
  );
}

export default Wishlist;
