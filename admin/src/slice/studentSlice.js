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

export const studentSlice = createSlice({
  name: "studentSliceName",
  initialState,
  reducers: {
    addStudent: () => {},

    getStudents: () => {},

    getOneStudent: () => {},

    successStudent: (state, action) => {
      state.data = action.payload;
    },

    removeStudent: () => {},

    updateStudent: () => {},

    failedStudent: (state, action) => {
      state.response += action.payload;
    },
  },
});

export const {
  addStudent,
  getStudents,
  getOneStudent,
  successStudent,
  removeStudent,
  updateStudent,
  failedStudent,
} = studentSlice.actions;

export default studentSlice.reducer;
