import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import datePickerReducer from './datePickerSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    datePicker: datePickerReducer,
  },
});
