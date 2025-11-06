import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { DonationListItem } from '../types/donations';
import type { GradeState } from '../types/store';
import { DonationsApi } from '../api/donations';
import { StudentsApi } from '../api/students';

// Thunks
export const fetchClassNameByStudentId = createAsyncThunk<{ grade: string }, string>(
  'grade/fetchClassNameByStudentId',
  async (studentId, thunkApi) => {
    try {
      return await DonationsApi.getClassNameByStudentId(studentId);
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

export const fetchClassSumTarget = createAsyncThunk<
  { classSum: number; target?: { name: string; targetSum: number; remainingAmount: number } },
  string
>(
  'grade/fetchClassSumTarget',
  async (studentId, thunkApi) => {
    try {
      return await DonationsApi.getClassSumTarget(studentId);
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

export const fetchDonationsListByGrade = createAsyncThunk<
  DonationListItem[],
  string,
  { rejectValue: string }
>(
  'grade/fetchDonationsListByGrade',
  async (grade: string, { rejectWithValue }) => {
    try {
      return await DonationsApi.getClassDonationsList(grade);
    } catch (err: any) {
      return rejectWithValue(err?.message ?? 'Failed to fetch donations list');
    }
  }
);

export const fetchStudentsDonationsByGrade = createAsyncThunk<
  GradeState['students'],
  string
>(
  'grade/fetchStudentsDonationsByGrade',
  async (grade: string, thunkApi) => {
    try {
      return await StudentsApi.getStudentsDonationsByGrade(grade);
    } catch (err) {
      return thunkApi.rejectWithValue(err);
    }
  }
);

// State type moved to src/types/store.ts and donation list item to src/types/donations.ts

const initialState: GradeState = {
  gradeName: undefined,
  classSum: undefined,
  target: null,
  donations: [],
  students: [],
  status: 'idle',
  error: undefined,
};

// Slice
export const gradeSlice = createSlice({
  name: 'grade',
  initialState,
  reducers: {
    resetGradeState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchClassNameByStudentId.pending, (state) => {
        state.status = 'loading';
        state.error = undefined;
      })
      .addCase(
        fetchClassNameByStudentId.fulfilled,
        (state, action) => {
          state.status = 'succeeded';
          state.gradeName = action.payload.grade;
        }
      )
      .addCase(fetchClassNameByStudentId.rejected, (state, action) => {
        state.status = 'failed';
        state.error = String(action.payload || action.error.message || 'Failed to fetch class name');
      })
      .addCase(
        fetchClassSumTarget.fulfilled,
        (state, action) => {
          state.classSum = action.payload.classSum;
          state.target = action.payload.target ?? null;
        }
      )
      .addCase(fetchDonationsListByGrade.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(
        fetchDonationsListByGrade.fulfilled,
        (state, action) => {
          state.status = 'succeeded';
          state.donations = action.payload;
        }
      )
      .addCase(fetchDonationsListByGrade.rejected, (state, action) => {
        state.status = 'failed';
        state.error = String(action.payload || action.error.message || 'Failed to fetch grade donations list');
      })
      .addCase(
        fetchStudentsDonationsByGrade.fulfilled,
        (state, action) => {
          state.students = action.payload;
        }
      );
  },
});

// Actions & Reducer
export const { resetGradeState } = gradeSlice.actions;
export default gradeSlice.reducer;

// Selectors
export const selectGradeName = (s: { grade: GradeState }) => s.grade.gradeName;
export const selectGradeDonations = (s: { grade: GradeState }) => s.grade.donations;
export const selectGradeStudents = (s: { grade: GradeState }) => s.grade.students;
export const selectGradeTarget = (s: { grade: GradeState }) => ({
  classSum: s.grade.classSum ?? 0,
  target: s.grade.target ?? null,
});
