import { createSlice } from '@reduxjs/toolkit';
import moment from 'moment';

const initialState = {
  selectedDate: moment().format('YYYY-MM-DD'),
  selectedTime: moment().format('HH:mm'),
  isCalendarVisible: false,
  isTimePickerVisible: false,
};

const datePickerSlice = createSlice({
  name: 'datePicker',
  initialState,
  reducers: {
    setSelectedDate: (state, action) => {
      state.selectedDate = action.payload;
    },
    setSelectedTime: (state, action) => {
      state.selectedTime = action.payload;
    },
    toggleCalendar: (state) => {
      state.isCalendarVisible = !state.isCalendarVisible;
    },
    toggleTimePicker: (state) => {
      state.isTimePickerVisible = !state.isTimePickerVisible;
    },
    hideCalendar: (state) => {
      state.isCalendarVisible = false;
    },
    hideTimePicker: (state) => {
      state.isTimePickerVisible = false;
    },
  },
});

export const {
  setSelectedDate,
  setSelectedTime,
  toggleCalendar,
  toggleTimePicker,
  hideCalendar,
  hideTimePicker,
} = datePickerSlice.actions;

export default datePickerSlice.reducer;
