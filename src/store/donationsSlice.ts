import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { DonationsApi } from '../api/donations';
import type { DonationItem, DonationProducts, DonationDetails, DonationRecordLookup } from '../types/donations';

export const fetchStudentDonations = createAsyncThunk(
  'donations/fetchStudentDonations',
  async (studentId: string, thunkApi) => {
    try {
      return await DonationsApi.getStudentDonations(studentId);
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

export const fetchStudentDonationSum = createAsyncThunk(
  'donations/fetchStudentDonationSum',
  async (studentId: string, thunkApi) => {
    try {
      return await DonationsApi.getStudentSum(studentId);
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

export const fetchDonationProducts = createAsyncThunk(
  'donations/fetchDonationProducts',
  async (donationId: string, thunkApi) => {
    try {
      return await DonationsApi.getDonationProducts(donationId);
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

export const fetchDonationDetailsBySubmission = createAsyncThunk(
  'donations/fetchDonationDetailsBySubmission',
  async (submissionId: string, thunkApi) => {
    try {
      return await DonationsApi.getDetailsBySubmissionId(submissionId);
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

export const fetchDonationRecordByDonationId = createAsyncThunk(
  'donations/fetchDonationRecordByDonationId',
  async (donationId: string, thunkApi) => {
    try {
      return await DonationsApi.getByDonationId(donationId);
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

export const updateDonationsStatuses = createAsyncThunk(
  'donations/updateStatuses',
  async (donationIds: string[], thunkApi) => {
    try {
      return await DonationsApi.updateStatuses(donationIds);
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

import type { DonationsState } from '../types/store';

const initialState: DonationsState = {
  items: [],
  sum: undefined,
  products: null,
  details: null,
  recordLookup: null,
  status: 'idle',
  error: undefined,
};

export const donationsSlice = createSlice({
  name: 'donations',
  initialState,
  reducers: {
    resetDonationsState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudentDonations.pending, (state) => {
        state.status = 'loading';
        state.error = undefined;
      })
      .addCase(fetchStudentDonations.fulfilled, (state, action: PayloadAction<DonationItem[]>) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchStudentDonations.rejected, (state, action) => {
        state.status = 'failed';
        state.error = String(action.payload || action.error.message || 'Failed to fetch donations');
      })
      .addCase(fetchStudentDonationSum.fulfilled, (state, action: PayloadAction<{ sum: number }>) => {
        state.sum = action.payload.sum ?? 0;
      })
      .addCase(fetchDonationProducts.fulfilled, (state, action: PayloadAction<DonationProducts>) => {
        state.products = action.payload;
      })
      .addCase(fetchDonationDetailsBySubmission.fulfilled, (state, action: PayloadAction<DonationDetails>) => {
        state.details = action.payload;
      })
      .addCase(fetchDonationRecordByDonationId.fulfilled, (state, action: PayloadAction<DonationRecordLookup>) => {
        state.recordLookup = action.payload;
      });
  },
});

export const { resetDonationsState } = donationsSlice.actions;
export default donationsSlice.reducer;
