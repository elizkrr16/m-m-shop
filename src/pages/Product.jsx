import { allProducts } from '../data/products';

import { useAppDispatch } from '../store/hooks/useAppDispatch.js';
import { addToCart } from '../store/slices/cartSlice.js';
import { toggleWishlist } from '../store/slices/productsSlice.js';

function Product({ productId, onNavigate, wishlist }) {
  const dispatch = useAppDispatch();

  const product = allProducts.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="main">
        <h2>Товар не найден</h2>
        <button onClick={() => onNavigate('/catalog')} className="btn-primary">
          Вернуться в каталог
        </button>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="main">
      <button onClick={() => onNavigate('/catalog')} className="back-btn">
        ← Вернуться
      </button>

      <h1>{product.name}</h1>
      <div>{product.price.toLocaleString()} ₽</div>
      <p>{product.description}</p>

      <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
        <button onClick={() => dispatch(addToCart(product))}>
          Добавить в корзину
        </button>

        <button onClick={() => dispatch(toggleWishlist(product.id))}>
          {/* {isWishlisted ? '♥ В избранном' : '♡ Добавить в избранное'} */}
        </button>
      </div>
    </div>
  );
}

export default Product;
