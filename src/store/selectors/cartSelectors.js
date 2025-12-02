import { createSelector } from '@reduxjs/toolkit';

const selectCart = (state) => state.cart;

export const selectCartItems = createSelector(
  [selectCart],
  (cart) => cart.items
);

export const selectCartTotalPrice = createSelector(
  [selectCart],
  (cart) => cart.totalPrice
);

// пример вычисляемого значения
export const selectCartItemsWithSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.map((item) => ({
      ...item,
      subtotal: item.price * item.quantity,
    }))
);
