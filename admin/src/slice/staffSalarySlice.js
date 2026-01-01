import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loading: false,
  error: null,
  message: "",
  data: [],
};

export const staffSalarySlice = createSlice({
  name: "staffSalarySlice",
  initialState,
  reducers: {
    /* ===== REQUESTS ===== */
    addStaffSalary: () => {},
    getStaffSalaries: () => {},
    getOneStaffSalary: () => {},
    updateStaffSalary: () => {},
    removeStaffSalary: () => {},

    /* ===== SUCCESS ===== */
    successStaffSalary: (state, action) => {
      state.data = action.payload;
      state.loading = false;
      state.error = null;
    },

    /* ===== FAILURE ===== */
    failedStaffSalary: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  addStaffSalary,
  getStaffSalaries,
  getOneStaffSalary,
  updateStaffSalary,
  removeStaffSalary,
  successStaffSalary,
  failedStaffSalary,
} = staffSalarySlice.actions;

export default staffSalarySlice.reducer;
