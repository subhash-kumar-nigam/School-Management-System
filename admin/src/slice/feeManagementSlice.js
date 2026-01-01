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

export const feeManagementSlice = createSlice({
  name: "feeManagementSliceName",
  initialState,
  reducers: {
    /* ===== CREATE ===== */
    addFeeManagement: () => {},

    /* ===== GET ALL ===== */
    getFeeManagements: () => {},

    /* ===== GET ONE ===== */
    getOneFeeManagement: () => {},

    /* ===== SUCCESS ===== */
    successFeeManagement: (state, action) => {
      state.data = action.payload;
      state.loading = false;
    },

    /* ===== DELETE ===== */
    removeFeeManagement: () => {},

    /* ===== UPDATE ===== */
    updateFeeManagement: () => {},

    /* ===== FAILED ===== */
    failedFeeManagement: (state, action) => {
      state.response = action.payload;
      state.loading = false;
    },
  },
});

export const {
  addFeeManagement,
  getFeeManagements,
  getOneFeeManagement,
  successFeeManagement,
  removeFeeManagement,
  updateFeeManagement,
  failedFeeManagement,
} = feeManagementSlice.actions;

export default feeManagementSlice.reducer;
