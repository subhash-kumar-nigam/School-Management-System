// store.js

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

// Slices
import counterSlice from '../slice/counterSlice';
import authSlice from '../slice/authSlice';
import productSlice from '../slice/productSlice';
import userSlice from '../slice/userSlice';
import orderSlice from '../slice/orderSlice';
import contactUsSlice from '../slice/contactUsSlice';
import internshipSlice from '../slice/internshipSlice';
import gallerySlice from '../slice/gallerySlice';
import mediaSlice from '../slice/mediaSlice';
import enquireSlice from '../slice/enquireSlice';
import bannerSlice from '../slice/bannerSlice';
import ourteamSlice from '../slice/ourteamSlice';
import customerSlice from '../slice/customerSlice';
import orderSliceDB from '../slice/orderSliceDB';
import teacherReducer from '../slice/teacherSlice';

import newsSlice from '../slice/newsSlice';
import eventReducer from '../slice/eventSlice';
import admissionReducer from '../slice/admissionSlice';
import awardReducer from '../slice/awardSlice';
import holidayReducer from '../slice/holidaySlice';
import uniformReducer from '../slice/uniformSlice';
import busReducer from '../slice/busSlice';
import timetableReducer from "../slice/timetableSlice";
import faqReducer from '../slice/faqSlice';
import highlightReducer from '../slice/highlightSlice';
import topStudentReducer from '../slice/topStudentSlice';
import infrastructureReducer from '../slice/infrastructureSlice';
import managementReducer from '../slice/managementSlice';
import examupdateReducer from "../slice/examupdateSlice";
import schoolNotificationReducer from '../slice/schoolNotificationSlice';
import syllabusReducer from '../slice/syllabusSlice';
import staffSalaryReducer from "../slice/staffSalarySlice";
import feesReducer from '../slice/feeManagementSlice';
import studentReducer from "../slice/studentSlice";
import feeStructureReducer from '../slice/feeStructureSlice';
import boardMessageReducer from "../slice/boardMessageSlice";
import academicCalendarReducer from "../slice/academicCalendarSlice";
import academicSectionReducer from "../slice/academicSectionSlice";
import staffReducer from "../slice/staffSlice";
import feeManagementReducer from "../slice/feeManagementSlice";



// Root saga
import rootSaga from '../apis/rootSaga';

// Persist configuration
const persistConfig = {
  key: 'root',
  storage,
  whitelist: [], // Add slices here if you want them persisted
};

// Combine reducers
const rootReducer = combineReducers({
  counter: counterSlice,
  academicCalendar: academicCalendarReducer,
  academicSection: academicSectionReducer,
  auth: authSlice,
  product: productSlice,
  gallery: gallerySlice,
  media: mediaSlice,
  enquire: enquireSlice,
  boardMessage: boardMessageReducer,
  user: userSlice,
  order: orderSlice,
  orderDB: orderSliceDB,
  contactus: contactUsSlice,
  internship: internshipSlice,
  banner: bannerSlice,
  ourteam: ourteamSlice,
  teacher: teacherReducer,
 student: studentReducer,
  customer: customerSlice,
  news: newsSlice,
  event: eventReducer,
  admission: admissionReducer,
  award: awardReducer,
  holiday: holidayReducer,
  uniform: uniformReducer,
  bus: busReducer,
  timetable: timetableReducer,
  faqs: faqReducer,
  highlight: highlightReducer,
 topStudent: topStudentReducer,
  infrastructure: infrastructureReducer,
  management: managementReducer,
  examupdate: examupdateReducer,
  schoolNotification: schoolNotificationReducer,
  syllabus: syllabusReducer,
 feeManagement: feeManagementReducer,
  fees: feesReducer,
  staff: staffReducer,
   staffSalary: staffSalaryReducer,
  feeStructure: feeStructureReducer,
 

});

// Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Create saga middleware
const sagaMiddleware = createSagaMiddleware();

// Configure store
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false,
      serializableCheck: {

        ignoredActions: [
          'persist/PERSIST',
          'teacher/addTeacher',
          'teacher/updateTeacher',
          'event/addEvent',
          'event/updateEvent',
        ],
        ignoredPaths: [
          'teacher.formData',
          'event.formData',
        ],
      },
    }).concat(sagaMiddleware),
  devTools: process.env.NODE_ENV !== 'production',
});

// Run root saga
sagaMiddleware.run(rootSaga);

// Persistor
const persistor = persistStore(store);

export { store, persistor };
