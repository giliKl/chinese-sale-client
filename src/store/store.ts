import { configureStore } from '@reduxjs/toolkit';
import students from './studentsSlice';
import donations from './donationsSlice';
import grade from './gradeSlice';
import orders from './orderSlice';
import product from './productSlice';
import settings from './settingSlice';

export const store = configureStore({
  reducer: {
    students,
    donations,
    grade,
    orders,
    product,
    settings,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

