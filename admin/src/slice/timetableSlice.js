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

export const timetableSlice = createSlice({
  name: "timetableSliceName",
  initialState,
  reducers: {
    // 🔹 API Trigger Actions (Saga / Thunk handle karega)
    addTimeTable: () => {},
    getTimeTables: () => {},
    getOneTimeTable: () => {},
    removeTimeTable: () => {},
    updateTimeTable: () => {},

    // 🔹 Success
    successTimeTable: (state, action) => {
      state.data = action.payload;
      state.loading = false;
    },

    // 🔹 Failure
    failedTimeTable: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  addTimeTable,
  getTimeTables,
  getOneTimeTable,
  removeTimeTable,
  updateTimeTable,
  successTimeTable,
  failedTimeTable,
} = timetableSlice.actions;

export default timetableSlice.reducer;
