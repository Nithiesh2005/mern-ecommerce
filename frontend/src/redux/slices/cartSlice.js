import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

export const getCart = createAsyncThunk('cart/getCart', async () => {
  const response = await api.get('/cart');
  return response.data.data;
});

export const addToCart = createAsyncThunk('cart/addToCart', async ({ productId, quantity }) => {
  const response = await api.post('/cart', { productId, quantity });
  return response.data.data;
});

export const updateCartItem = createAsyncThunk(
  'cart/updateCartItem',
  async ({ productId, quantity }) => {
    const response = await api.put(`/cart/${productId}`, { quantity });
    return response.data.data;
  }
);

export const removeFromCart = createAsyncThunk('cart/removeFromCart', async (productId) => {
  const response = await api.delete(`/cart/${productId}`);
  return response.data.data;
});

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(getCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items || [];
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.items = action.payload.items || [];
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.items = action.payload.items || [];
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.items = action.payload.items || [];
      });
  },
});

export default cartSlice.reducer;
