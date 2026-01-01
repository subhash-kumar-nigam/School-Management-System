import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  user: null,
  response: null,
  loading: false,
  error: null,
  callTimes: 0,
  message: '',
  data: []
}

export const uniformSlice = createSlice({
  name: 'uniformSlice',
  initialState,
  reducers: {
    addUniform: () => {},
    getUniforms: () => {},
    getOneUniform: () => {},

    successUniform: (state, action) => {
      state.data = action.payload
    },
    removeUniform: () => {},
    updateUniform: () => {},
    failedUniform: (state, action) => {
      state.response += action.payload
    },
  },
})

export const { 
  addUniform, 
  removeUniform, 
  updateUniform, 
  getUniforms, 
  successUniform, 
  getOneUniform, 
  failedUniform 
} = uniformSlice.actions

// ✅ Reducer export
export default uniformSlice.reducer
