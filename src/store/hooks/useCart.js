import { useAppSelector, useAppDispatch } from './index.js';
import { addToCart, removeFromCart, updateQuantity, clearCart } from '../slices/cartSlice.js';

export const useCart = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(state => state.cart.items);
  const totalPrice = useAppSelector(state => state.cart.totalPrice);

  return {
    items,
    totalPrice,
    itemCount: items.length,
    addToCart: (product) => dispatch(addToCart(product)),
    removeFromCart: (productId) => dispatch(removeFromCart(productId)),
    updateQuantity: (productId, quantity) => dispatch(updateQuantity({ productId, quantity })),
    clearCart: () => dispatch(clearCart()),
  };
};
