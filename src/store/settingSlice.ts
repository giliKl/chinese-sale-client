import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { StudentsApi } from '../api/students';
import { WinnersApi } from '../api/winners';
import type { TodayWinner, DailyLotteryData } from '../types/settings';
import type { SettingsState } from '../types/store';

export const fetchDateFeatureByName = createAsyncThunk(
  'settings/fetchDateFeatureByName',
  async (name: string, thunkApi) => {
    try {
      return await StudentsApi.getDateFeature(name);
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

export const fetchDailyLotteryData = createAsyncThunk(
  'settings/fetchDailyLotteryData',
  async (_, thunkApi) => {
    try {
      return await WinnersApi.getDailyLotteryData();
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

export const fetchTodayWinners = createAsyncThunk(
  'settings/fetchTodayWinners',
  async (_, thunkApi) => {
    try {
      return await WinnersApi.getTodayWinners();
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

const initialState: SettingsState = {
  dateFeature: undefined,
  lottery: undefined,
  todayWinners: undefined,
  status: 'idle',
  error: undefined,
};

export const settingSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    resetSettingsState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDateFeatureByName.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchDateFeatureByName.fulfilled, (state, action: PayloadAction<string>) => {
        state.status = 'succeeded';
        state.dateFeature = action.payload;
      })
      .addCase(fetchDateFeatureByName.rejected, (state, action) => {
        state.status = 'failed';
        state.error = String(action.payload || action.error.message || 'Failed to fetch date feature');
      })
      .addCase(fetchDailyLotteryData.fulfilled, (state, action: PayloadAction<DailyLotteryData>) => {
        state.lottery = action.payload;
      })
      .addCase(fetchTodayWinners.fulfilled, (state, action: PayloadAction<TodayWinner[] | string>) => {
        state.todayWinners = action.payload;
      });
  },
});

export const { resetSettingsState } = settingSlice.actions;
export default settingSlice.reducer;
