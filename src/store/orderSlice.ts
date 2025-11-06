import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { OrderItem } from '../types/orders';
import type { OrdersState } from '../types/store';
import { StudentsApi } from '../api/students';

export const fetchStudentOrders = createAsyncThunk(
  'orders/fetchStudentOrders',
  async (studentId: string, thunkApi) => {
    try {
      return await StudentsApi.getStudentOrders(studentId);
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

// state type moved to src/types/store.ts

const initialState: OrdersState = {
  items: [],
  status: 'idle',
  error: undefined,
};

export const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    resetOrdersState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudentOrders.pending, (state) => {
        state.status = 'loading';
        state.error = undefined;
      })
      .addCase(fetchStudentOrders.fulfilled, (state, action: PayloadAction<OrderItem[]>) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchStudentOrders.rejected, (state, action) => {
        state.status = 'failed';
        state.error = String(action.payload || action.error.message || 'Failed to fetch orders');
      });
  },
});

export const { resetOrdersState } = orderSlice.actions;
export default orderSlice.reducer;
