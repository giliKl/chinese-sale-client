import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import type { LoginResult, KasharitLogin } from '../types/student';
import type { OrderItem } from '../types/orders';
import type { StudentsState } from '../types/store';
import type { PointsResult } from '../types/settings';
import { StudentsApi } from '../api/students';
import { PointsApi } from '../api/points';

export const fetchStudentByPassword = createAsyncThunk(
  'students/fetchByPassword',
  async (password: string, thunkApi) => {
    try {
      return await StudentsApi.getByPassword(password);
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

export const fetchKasharitLogin = createAsyncThunk(
  'students/fetchKasharitLogin',
  async (params: { password: string; classCode: string }, thunkApi) => {
    try {
      const { password, classCode } = params;
      return await StudentsApi.getKasharitLogin(password, classCode);
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

export const fetchIsOrderPrint = createAsyncThunk(
  'students/fetchIsOrderPrint',
  async (studentId: string, thunkApi) => {
    try {
      return await StudentsApi.getIsOrderPrint(studentId);
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

export const updateIsPrint = createAsyncThunk(
  'students/updateIsPrint',
  async (studentId: string, thunkApi) => {
    try {
      return await StudentsApi.updateIsPrint(studentId);
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

export const fetchStudentOrders = createAsyncThunk(
  'students/fetchStudentOrders',
  async (studentId: string, thunkApi) => {
    try {
      return await StudentsApi.getStudentOrders(studentId);
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

export const fetchPointsByStudentId = createAsyncThunk(
  'students/fetchPoints',
  async (studentId: string, thunkApi) => {
    try {
      return await PointsApi.getByStudentId(studentId);
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

// state type moved to src/types/store.ts

const initialState: StudentsState = {
  login: null,
  kasharit: null,
  isPrint: undefined,
  orders: [],
  points: undefined,
  status: 'idle',
  error: undefined,
};

export const studentsSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    resetStudentState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudentByPassword.pending, (state) => {
        state.status = 'loading';
        state.error = undefined;
      })
      .addCase(fetchStudentByPassword.fulfilled, (state, action: PayloadAction<LoginResult>) => {
        state.status = 'succeeded';
        state.login = action.payload;
      })
      .addCase(fetchStudentByPassword.rejected, (state, action) => {
        state.status = 'failed';
        state.error = String(action.payload || action.error.message || 'Failed to login');
      })
      .addCase(fetchKasharitLogin.fulfilled, (state, action: PayloadAction<KasharitLogin>) => {
        state.kasharit = action.payload;
      })
      .addCase(fetchIsOrderPrint.fulfilled, (state, action: PayloadAction<boolean>) => {
        state.isPrint = action.payload;
      })
      .addCase(updateIsPrint.fulfilled, (state) => {
        state.isPrint = true;
      })
      .addCase(fetchStudentOrders.fulfilled, (state, action: PayloadAction<OrderItem[]>) => {
        state.orders = action.payload;
      })
      .addCase(fetchPointsByStudentId.fulfilled, (state, action: PayloadAction<PointsResult>) => {
        state.points = action.payload.points;
      });
  },
});

export const { resetStudentState } = studentsSlice.actions;
export default studentsSlice.reducer;
