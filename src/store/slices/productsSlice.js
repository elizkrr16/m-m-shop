import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  wishlist: [],
  filters: {
    category: null,
    priceRange: [0, 1000],
  },
  selectedProduct: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setWishlist: (state, action) => {
      state.wishlist = Array.isArray(action.payload) ? action.payload : [];
    },

    toggleWishlist: (state, action) => {
      const productId = action.payload;
      const index = state.wishlist.indexOf(productId);

      if (index > -1) state.wishlist.splice(index, 1);
      else state.wishlist.push(productId);
    },

    setCategory: (state, action) => {
      state.filters.category = action.payload;
    },

    setPriceRange: (state, action) => {
      state.filters.priceRange = action.payload;
    },

    selectProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },

    clearFilters: (state) => {
      state.filters = { category: null, priceRange: [0, 1000] };
    },
  },
});

export const {
  setWishlist,
  toggleWishlist,
  setCategory,
  setPriceRange,
  selectProduct,
  clearFilters,
} = productsSlice.actions;

export default productsSlice.reducer;
