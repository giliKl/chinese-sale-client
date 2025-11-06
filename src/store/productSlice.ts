import { createSlice } from '@reduxjs/toolkit';
import type { ProductState } from '../types/store';

// Placeholder slice to hold product-related UI state if needed.
// Server exposes donation-products; those are handled in donationsSlice for now.

const initialState: ProductState = {};

export const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {},
});

export default productSlice.reducer;
