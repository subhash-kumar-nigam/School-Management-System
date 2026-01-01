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

export const boardMessageSlice = createSlice({
  name: "boardMessageSliceName",
  initialState,
  reducers: {
    // 🔹 Trigger actions (Saga handle karega)
    addBoardMessage: () => {},
    getBoardMessages: () => {},
    getOneBoardMessage: () => {},
    removeBoardMessage: () => {},
    updateBoardMessage: () => {},

    // 🔹 Success
    successBoardMessage: (state, action) => {
      state.data = action.payload;
      state.loading = false;
    },

    // 🔹 Failure
    failedBoardMessage: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  addBoardMessage,
  getBoardMessages,
  getOneBoardMessage,
  removeBoardMessage,
  updateBoardMessage,
  successBoardMessage,
  failedBoardMessage,
} = boardMessageSlice.actions;

export default boardMessageSlice.reducer;
