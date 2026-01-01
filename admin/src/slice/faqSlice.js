import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  faqs: [],       // ✅ FAQs ka data
  loading: false,
  error: null,
  message: '',
  response: null,
  callTimes: 0
}

export const faqSlice = createSlice({
  name: 'faqSliceName',
  initialState,
  reducers: {
    addFaq: () => {},        
    getFaqs: () => {},       
    getOneFaq: () => {},     
    updateFaq: () => {},    
    removeFaq: () => {},    

    successFaq: (state, action) => {
      state.faqs = action.payload   
    },

    failedFaq: (state, action) => {
      state.error = action.payload  
    }
  },
})

export const { 
  addFaq, 
  getFaqs, 
  getOneFaq, 
  updateFaq, 
  removeFaq, 
  successFaq, 
  failedFaq 
} = faqSlice.actions

export default faqSlice.reducer
