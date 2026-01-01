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

export const academicSectionSlice = createSlice({
  name: "academicSectionSliceName",
  initialState,
  reducers: {
    // 🔹 Saga listeners
    addAcademicSection: () => {},
    getAcademicSections: () => {},
    getOneAcademicSection: () => {},
    updateAcademicSection: () => {},
    removeAcademicSection: () => {},

    // 🔹 Common reducers
    successAcademicSection: (state, action) => {
      state.data = action.payload;
      state.loading = false;
    },
    failedAcademicSection: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    setAcademicSectionLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  addAcademicSection,
  getAcademicSections,
  getOneAcademicSection,
  updateAcademicSection,
  removeAcademicSection,
  successAcademicSection,
  failedAcademicSection,
  setAcademicSectionLoading,
} = academicSectionSlice.actions;

export default academicSectionSlice.reducer;
