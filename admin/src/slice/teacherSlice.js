import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  data: [],
  loading: false,
  error: null,
};

const teacherSlice = createSlice({
  name: 'teacher',
  initialState,
  reducers: {
    // Trigger sagas
    getTeacher: (state) => { state.loading = true; },
    getOneTeacher: (state) => { state.loading = true; },
    addTeacher: (state) => { state.loading = true; },
    updateTeacher: (state) => { state.loading = true; },
    removeTeacher: (state) => { state.loading = true; },

    // Saga success / failure
    successTeacher: (state, action) => {
      state.loading = false;
      state.data = action.payload;
      state.error = null;
    },
    failedTeacher: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  getTeacher,
  getOneTeacher,
  addTeacher,
  updateTeacher,
  removeTeacher,
  successTeacher,
  failedTeacher,
} = teacherSlice.actions;

export default teacherSlice.reducer;
