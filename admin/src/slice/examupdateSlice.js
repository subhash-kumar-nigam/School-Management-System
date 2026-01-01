import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: [],
  loading: false,
  error: null,
};

export const examupdateSlice = createSlice({
  name: "examupdate",
  initialState,
  reducers: {
    // Saga listeners
    addExamupdate: () => {},
    getExamupdates: () => {},
    getOneExamupdate: () => {},
    updateExamupdate: () => {},
    removeExamupdate: () => {},

    // Reducers
    successExamupdate: (state, action) => {
      state.data = action.payload;
      state.loading = false;
      state.error = null;
    },

    failedExamupdate: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  addExamupdate,
  getExamupdates,
  getOneExamupdate,
  updateExamupdate,
  removeExamupdate,
  successExamupdate,
  failedExamupdate,
  setLoading,
} = examupdateSlice.actions;

export default examupdateSlice.reducer;
