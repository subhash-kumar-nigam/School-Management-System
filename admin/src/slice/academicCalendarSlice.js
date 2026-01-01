import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  response: null,
  loading: false,
  error: null,
  callTimes: 0,
  message: "",
  data: [],
};

export const academicCalendarSlice = createSlice({
  name: "academicCalendarSliceName",
  initialState,
  reducers: {
    // 🔹 Saga listener actions
    addAcademicCalendar: () => {},
    getAcademicCalendars: () => {},
    getOneAcademicCalendar: () => {},
    updateAcademicCalendar: () => {},
    removeAcademicCalendar: () => {},

    // 🔹 Common reducers
    successAcademicCalendar: (state, action) => {
      state.data = action.payload;
      state.loading = false;
    },
    failedAcademicCalendar: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    setAcademicCalendarLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  addAcademicCalendar,
  getAcademicCalendars,
  getOneAcademicCalendar,
  updateAcademicCalendar,
  removeAcademicCalendar,
  successAcademicCalendar,
  failedAcademicCalendar,
  setAcademicCalendarLoading,
} = academicCalendarSlice.actions;

export default academicCalendarSlice.reducer;
