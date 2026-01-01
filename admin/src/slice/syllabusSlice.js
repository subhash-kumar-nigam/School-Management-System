import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  data: [],
  loading: false,
  error: null,
};

export const syllabusSlice = createSlice({
  name: 'syllabus',
  initialState,
  reducers: {
    setLoading: (state) => { state.loading = true; },
    getSyllabuses: () => {},
    getOneSyllabus: () => {},
    addSyllabus: () => {},
    updateSyllabus: () => {},
    removeSyllabus: () => {},
    successSyllabus: (state, action) => {
      state.data = action.payload;
      state.loading = false;
    },
    failedSyllabus: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  getSyllabuses,
  getOneSyllabus,
  addSyllabus,
  updateSyllabus,
  removeSyllabus,
  successSyllabus,
  failedSyllabus,
  setLoading,
} = syllabusSlice.actions;

export default syllabusSlice.reducer;
