import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  data: [],      // list या single data
  loading: false,
  error: null,
};

export const topStudentSlice = createSlice({
  name: 'topStudentSlice',
  initialState,
  reducers: {
    addTopStudent: (state) => {
      state.loading = true;
    },
    getTopStudents: (state) => {
      state.loading = true;
    },
    getOneTopStudent: (state) => {
      state.loading = true;
    },
    updateTopStudent: (state) => {
      state.loading = true;
    },
    removeTopStudent: (state) => {
      state.loading = true;
    },

    successTopStudent: (state, action) => {
      state.loading = false;
      state.data = action.payload;
      state.error = null;
    },
    failedTopStudent: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  addTopStudent,
  getTopStudents,
  getOneTopStudent,
  updateTopStudent,
  removeTopStudent,
  successTopStudent,
  failedTopStudent,
} = topStudentSlice.actions;

export default topStudentSlice.reducer;
