import { useAppDispatch } from './useAppDispatch';
import { useAppSelector } from './useAppSelector';
import {
  setFilter,
  setSortBy,
  clearProductsError,
} from '../slices/productsSlice';
import {
  fetchProducts,
  createProduct,
  updateProductThunk,
  deleteProductThunk,
} from '../thunks/productThunks';

export const useProducts = () => {
  const dispatch = useAppDispatch();
  const { items, filter, sortBy, loading, error } = useAppSelector(
    (state) => state.products
  );

  return {
    items,
    filter,
    sortBy,
    loading,
    error,
    setFilter: (value) => dispatch(setFilter(value)),
    setSortBy: (value) => dispatch(setSortBy(value)),
    clearError: () => dispatch(clearProductsError()),
    fetchProducts: () => dispatch(fetchProducts()),
    createProduct: (data) => dispatch(createProduct(data)),
    updateProduct: (id, data) => dispatch(updateProductThunk({ id, data })),
    deleteProduct: (id) => dispatch(deleteProductThunk(id)),
  };
};
