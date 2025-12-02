import { createSelector } from '@reduxjs/toolkit';

const selectProductsState = (state) => state.products;

export const selectAllProducts = createSelector(
  [selectProductsState],
  (productsState) => productsState.items
);

export const selectProductsFilter = createSelector(
  [selectProductsState],
  (productsState) => productsState.filter
);

export const selectProductsSortBy = createSelector(
  [selectProductsState],
  (productsState) => productsState.sortBy
);

export const selectFilteredAndSortedProducts = createSelector(
  [selectAllProducts, selectProductsFilter, selectProductsSortBy],
  (items, filter, sortBy) => {
    let filtered = items.filter((p) =>
      p.name.toLowerCase().includes(filter.toLowerCase())
    );

    if (sortBy === 'price') {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'name') {
      filtered = [...filtered].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    return filtered;
  }
);
