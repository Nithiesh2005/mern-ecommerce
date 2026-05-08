import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

export const getProducts = createAsyncThunk('products/getProducts', async (params) => {
  const response = await api.get('/products', { params });
  return response.data.data;
});

export const getProductById = createAsyncThunk('products/getProductById', async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data.data;
});

export const getFeaturedProducts = createAsyncThunk('products/getFeaturedProducts', async () => {
  const response = await api.get('/products/featured');
  return response.data.data;
});

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    selectedProduct: null,
    featured: [],
    loading: false,
    error: null,
    pagination: {},
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(getProductById.fulfilled, (state, action) => {
        state.selectedProduct = action.payload;
      })
      .addCase(getFeaturedProducts.fulfilled, (state, action) => {
        state.featured = action.payload;
      });
  },
});

export default productSlice.reducer;
