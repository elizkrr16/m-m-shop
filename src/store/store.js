import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice.js';
import cartReducer from './slices/cartSlice.js';
import productsReducer from './slices/productsSlice.js';
import uiReducer from './slices/uiSlice.js';
import postsReducer from './slices/postsSlice.js';

console.log('store.js загружается...');

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    products: productsReducer,
    ui: uiReducer,
    posts: postsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
        ignoredPaths: ['_persist'],
      },
    }),
  devTools: true, 
});

console.log('store.js загружен! DevTools включены!');
console.log('Начальное состояние:', store.getState());
