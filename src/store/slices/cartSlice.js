import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],              // [{ id, title, price, quantity }, ...]
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // ЭКШЕН 1: Добавить товар в корзину
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.items.find(item => item.id === product.id);
      
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ 
          ...product, 
          quantity: 1 
        });
      }
      
      state.totalPrice = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    },

    // ЭКШЕН 2: Удалить из корзины
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      state.totalPrice = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    },

    // ЭКШЕН 3: Изменить количество
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload;
      const item = state.items.find(i => i.id === productId);
      if (item && quantity > 0) {
        item.quantity = quantity;
      }
      state.totalPrice = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    },

    // ЭКШЕН 4: Очистить корзину
    clearCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
