import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// тут поставь свой реальный API для товаров
const API_URL = 'https://fakestoreapi.com/products';


export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(API_URL);
      return res.data;
    } catch (err) {
      return rejectWithValue('Не удалось загрузить товары');
    }
  }
);

export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (productData, { rejectWithValue }) => {
    try {
      const res = await axios.post(API_URL, productData);
      return res.data;
    } catch (err) {
      return rejectWithValue('Не удалось создать товар');
    }
  }
);

export const updateProductThunk = createAsyncThunk(
  'products/updateProduct',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`, data);
      return res.data;
    } catch (err) {
      return rejectWithValue('Не удалось обновить товар');
    }
  }
);

export const deleteProductThunk = createAsyncThunk(
  'products/deleteProduct',
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue('Не удалось удалить товар');
    }
  }
);
