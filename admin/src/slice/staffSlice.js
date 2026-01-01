import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: [],
  loading: false,
  error: null,
};

export const staffSlice = createSlice({
  name: "staffSlice",
  initialState,
  reducers: {
    addStaff: () => {},
    getStaff: () => {},
    getOneStaff: () => {},
    updateStaff: () => {},
    removeStaff: () => {},

    successStaff: (state, action) => {
      state.data = action.payload;
      state.loading = false;
      state.error = null;
    },

    failedStaff: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  addStaff,
  getStaff,
  getOneStaff,
  updateStaff,
  removeStaff,
  successStaff,
  failedStaff,
} = staffSlice.actions;

export default staffSlice.reducer;
