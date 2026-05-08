import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

export const createOrder = createAsyncThunk('orders/createOrder', async (orderData) => {
  const response = await api.post('/orders', orderData);
  return response.data.data;
});

export const getUserOrders = createAsyncThunk('orders/getUserOrders', async () => {
  const response = await api.get('/orders');
  return response.data.data;
});

export const getOrderById = createAsyncThunk('orders/getOrderById', async (id) => {
  const response = await api.get(`/orders/${id}`);
  return response.data.data;
});

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    items: [],
    selectedOrder: null,
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedOrder = action.payload;
      })
      .addCase(getUserOrders.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(getOrderById.fulfilled, (state, action) => {
        state.selectedOrder = action.payload;
      });
  },
});

export default orderSlice.reducer;
