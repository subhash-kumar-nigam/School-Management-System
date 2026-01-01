import { put, takeLatest } from 'redux-saga/effects';
import { signup, signin, success, failed } from '../slice/userSlice';
import { postRequest, getRequest, deleteRequest, patchRequest } from './ApiInstence';
import { toast } from 'react-toastify';
import { getContactUs, successContactUs, failedContactUs, removeContactUs, getDashboardData } from '../slice/contactUsSlice';
import { getResume, removeResume, getDashboardDataa, successResume } from '../slice/internshipSlice';
import { getEnquire, successEnquire, failedEnquire, removeEnquire } from '../slice/enquireSlice';
import { addProduct, getProduct, updateProduct, successProduct, removeProduct, getOneProduct, searchProductByName } from '../slice/productSlice';
import { getGallery, successGallery, removeGallery, addGallery, updateGallery, getOneGallery } from '../slice/gallerySlice';
import { getMedia, successMedia, removeMedia, addMedia, updateMedia, getOneMedia } from '../slice/mediaSlice';
import { getBanner, successBanner, removeBanner, addBanner, updateBanner, getOneBanner } from '../slice/bannerSlice';
import { failedCareer, getCareer, removeCareer, successCareer } from 'slice/careerSlice';
import { getOurteam, successOurteam, removeOurteam, addOurteam, updateOurteam, getOneOurteam, failedOurteam } from 'slice/ourteamSlice';
import { getCustomer, successCustomer, removeCustomer, addCustomer, updateCustomer, getOneCustomer, searchByMobile } from '../slice/customerSlice';
import { addOrderListDB, getOrderListDB, getOrderDeatilsDB, successOrderListDB, failedOrderListDB, updateOrderListDB } from '../slice/orderSliceDB';
import { getTeacher, getOneTeacher, addTeacher, updateTeacher, removeTeacher, successTeacher, failedTeacher, } from '../slice/teacherSlice';
import { getHighlight, getOneHighlight, addHighlight, updateHighlight, removeHighlight, successHighlight, failedHighlight, } from "../slice/highlightSlice";
import { getFaqs, getOneFaq, addFaq, updateFaq, removeFaq, successFaq, failedFaq } from 'slice/faqSlice';
import { getUniforms, getOneUniform, addUniform, updateUniform, removeUniform, successUniform, failedUniform } from '../slice/uniformSlice';
import { getHolidays, addHoliday, updateHoliday, removeHoliday, getOneHoliday, successHoliday, failedHoliday } from 'slice/holidaySlice';
import { getAwards, successAward, removeAward, addAward, updateAward, getOneAward, failedAward } from '../slice/awardSlice';
import { getInfrastructures, getOneInfrastructure, addInfrastructure, updateInfrastructure, removeInfrastructure, successInfrastructure, failedInfrastructure, } from '../slice/infrastructureSlice';
import { getTopStudents, getOneTopStudent, addTopStudent, updateTopStudent, removeTopStudent, successTopStudent, failedTopStudent, } from '../slice/topStudentSlice';
import { getAdmissions, removeAdmission, successAdmission, failedAdmission, } from '../slice/admissionSlice';
import { getEvent, getOneEvent, addEvent, updateEvent, removeEvent, successEvent, failedEvent } from '../slice/eventSlice';
import { getManagement, getOneManagement, addManagement, updateManagement, removeManagement, successManagement, failedManagement } from '../slice/managementSlice';
import { getNews, getOneNews, addNews, updateNews, removeNews, successNews, failedNews, } from '../slice/newsSlice';
import { getBuses, addBus, updateBus, removeBus, getOneBus, successBus, failedBus } from 'slice/busSlice';
import {
  getExamupdates,
  getOneExamupdate,
  addExamupdate,
  updateExamupdate,
  removeExamupdate,
  successExamupdate,
  failedExamupdate

} from "slice/examupdateSlice";
import {
  getStaff,
  getOneStaff,
  addStaff,
  updateStaff,
  removeStaff,
  successStaff,
  failedStaff,
} from "../slice/staffSlice";

import {
  getTimeTables,
  addTimeTable,
  updateTimeTable,
  removeTimeTable,
  getOneTimeTable,
  successTimeTable,
  failedTimeTable,
} from "slice/timetableSlice";
import {
  addStudent,
  getStudents,
  removeStudent,
  updateStudent,
  getOneStudent,
  successStudent,
  failedStudent,
} from "../slice/studentSlice";
import {
  addStaffSalary,
  getStaffSalaries,
  getOneStaffSalary,
  updateStaffSalary,
  removeStaffSalary,
  successStaffSalary,
  failedStaffSalary,
} from "../slice/staffSalarySlice";

import {
  getAcademicCalendars,
  getOneAcademicCalendar,
  addAcademicCalendar,
  updateAcademicCalendar,
  removeAcademicCalendar,
  successAcademicCalendar,
  failedAcademicCalendar,
} from "slice/academicCalendarSlice";
import {
  addAcademicSection,
  getAcademicSections,
  getOneAcademicSection,
  updateAcademicSection,
  removeAcademicSection,
  successAcademicSection,
  failedAcademicSection,
} from "slice/academicSectionSlice";


import {
  getSchoolNotifications,
  getOneSchoolNotification,
  addSchoolNotification,
  updateSchoolNotification,
  removeSchoolNotification,
  successSchoolNotification,
  failedSchoolNotification
} from 'slice/schoolNotificationSlice';
import {
  getFeeStructures,
  getOneFeeStructure,
  addFeeStructure,
  updateFeeStructure,
  removeFeeStructure,
  successFeeStructure,
  failedFeeStructure,
} from "slice/feeStructureSlice";

import {
  addBoardMessage,
  getBoardMessages,
  getOneBoardMessage,
  removeBoardMessage,
  updateBoardMessage,
  successBoardMessage,
  failedBoardMessage,
} from "../slice/boardMessageSlice";

import {
  getFeeManagements,
  addFeeManagement,
  updateFeeManagement,
  removeFeeManagement,
  getOneFeeManagement,
  successFeeManagement,
  failedFeeManagement,
} from "slice/feeManagementSlice";

import {
  getSyllabuses,
  getOneSyllabus,
  addSyllabus,
  updateSyllabus,
  removeSyllabus,
  successSyllabus,
  failedSyllabus,
} from 'slice/syllabusSlice';
import { updateOrderAPI } from './orderAPI/orderAPI';


// Generator function
function* signinUser({ payload }) {
  try {
    // You can also export the axios call as a function.
    console.log('ddddddddddddddddddddddddd111111111111')
    let response = yield postRequest('admin/signin', payload, {
      withCredentials: true, // Include cookies in the request
    });
    if (response == undefined) {
      response = {
        message: 'something wrong try after sometime'
      }
    }
    if (response?.status == 200) {
      yield put(success(response));
    } else {
      yield put(failed(response));
    }
  } catch (error) {
    yield put(failed(error));
  }
}

function* signupUser({ payload }) {
  try {
    const response = yield postRequest('register', payload);
    if (response?.status == 200) {
      yield put(success(response?.data));
    } else {
      yield put(failed(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

// admission start
function* getAdmissionsFun({ payload }) {
  try {
    const response = yield getRequest('admission', payload); // GET /admission
    if (response?.status === 200) {
      yield put(successAdmission(response.data.data));
    } else {
      yield put(failedAdmission(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message || 'Error fetching admissions');
    yield put(failedAdmission(error));
  }
}

// Delete one admission, then refresh list
function* removeAdmissionFun({ payload }) {
  try {
    const response = yield deleteRequest(`admission/${payload}`); // DELETE /admission/:id
    if (response?.status === 200) {
      const refresh = yield getRequest('admission');
      yield put(successAdmission(refresh.data));
    } else {
      yield put(failedAdmission(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message || 'Error deleting admission');
    yield put(failedAdmission(error));
  }
}

// admissioin end 

function* getContactUsFun({ payload }) {
  try {
    const response = yield getRequest('contactus', payload);
    if (response?.status == 200) {
      yield put(successContactUs(response?.data.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* getDashboardDataFun({ payload }) {
  try {
    const response = yield getRequest('dashboard', payload);
    if (response?.status == 200) {
      yield put(successContactUs(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}


function* getProductFun() {
  try {
    const response = yield getRequest('product');
    if (response?.status == 200) {
      yield put(successProduct(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* getOneProductFun({ payload }) {
  try {
    const response = yield getRequest(`product/one/${payload}`);
    if (response?.status == 200) {
      yield put(successProduct(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* removeContactUsFun({ payload }) {
  try {
    const response = yield deleteRequest(`contactus/${payload}`);
    if (response?.status == 200) {
      const response = yield getRequest('contactus', payload);
      yield put(successContactUs(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* removeProductFun({ payload }) {
  try {
    const response = yield deleteRequest(`product/${payload}`);
    if (response?.status == 200) {
      const response = yield getRequest('product', payload);
      yield put(successProduct(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* addProductFun({ payload }) {
  try {
    const response = yield postRequest(`product`, payload);
    if (response?.status == 200) {
      yield put(successProduct(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* searchProductByNameFun({ payload }) {
  try {
    const response = yield getRequest(`product/search?product=${payload}`);
    if (response?.status == 200) {
      yield put(successProduct(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* updateProductFun({ payload }) {
  try {
    const response = yield patchRequest(`product/${payload.id}`, payload.data);
    if (response?.status == 200) {
      yield put(successProduct(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

//Gallery Functions 
function* getGalleryFun() {
  try {
    const response = yield getRequest('gallery');
    if (response?.status == 200) {
      yield put(successGallery(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* getOneGalleryFun({ payload }) {
  try {
    const response = yield getRequest(`gallery/one/${payload}`);
    if (response?.status == 200) {
      yield put(successGallery(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* removeGalleryFun({ payload }) {
  try {
    const response = yield deleteRequest(`gallery/${payload}`);
    if (response?.status == 200) {
      const response = yield getRequest('gallery', payload);
      yield put(successGallery(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* addGalleryFun({ payload }) {
  try {
    const response = yield postRequest(`gallery`, payload);
    if (response?.status == 200) {
      yield put(successGallery(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* updateGalleryFun({ payload }) {
  try {
    const response = yield patchRequest(`gallery/${payload.id}`, payload.data);
    if (response?.status == 200) {
      yield put(successGallery(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}
//Media Functions 
function* getMediaFun() {
  try {
    const response = yield getRequest('media');
    if (response?.status == 200) {
      yield put(successMedia(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* getOneMediaFun({ payload }) {
  try {
    const response = yield getRequest(`media/one/${payload}`);
    if (response?.status == 200) {
      yield put(successMedia(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* removeMediaFun({ payload }) {
  try {
    const response = yield deleteRequest(`media/${payload}`);
    if (response?.status == 200) {
      const response = yield getRequest('media', payload);
      yield put(successMedia(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* addMediaFun({ payload }) {
  try {
    const response = yield postRequest(`media`, payload);
    if (response?.status == 200) {
      yield put(successMedia(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* updateMediaFun({ payload }) {
  try {
    const response = yield patchRequest(`media/${payload.id}`, payload.data);
    if (response?.status == 200) {
      yield put(successMedia(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}
// Enquire
function* getEnquireFun({ payload }) {
  try {
    const response = yield getRequest('enquire', payload, payload.header);
    if (response?.status == 200) {
      yield put(successEnquire(response?.data));
    } else {
      yield put(failedEnquire(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* removeEnquireFun({ payload }) {
  try {
    const response = yield deleteRequest(`enquire/${payload}`);
    if (response?.status == 200) {
      const response = yield getRequest('enquire', payload);
      yield put(successEnquire(response?.data));
    } else {
      yield put(failedEnquire(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* getCareerFun({ payload }) {
  try {
    const response = yield getRequest('career', payload);
    if (response?.status == 200) {
      yield put(successCareer(response?.data));
    } else {
      yield put(failedCareer(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* removeCareerFun({ payload }) {
  try {
    const response = yield deleteRequest(`career/${payload}`);
    if (response?.status == 200) {
      const response = yield getRequest('career', payload);
      yield put(success(response?.data));
    } else {
      yield put(failedCareer(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

//managemnt start
function* getManagementFun() {
  try {
    const response = yield getRequest('management');
    if (response?.status === 200) {
     yield put(successManagement(response?.data?.data));
    } else {
      yield put(failedManagement(response));
    }
  } catch (error) {
    console.log(error);
    toast.error(error?.message || 'Failed to fetch management team');
  }
}

// ✅ Fetch single management member
function* getOneManagementFun({ payload }) {
  try {
    const response = yield getRequest(`management/${payload}`);
    if (response?.status === 200) {
      yield put(successManagement(response?.data));
    } else {
      yield put(failedManagement(response));
    }
  } catch (error) {
    console.log(error);
    toast.error(error?.message || 'Failed to fetch management details');
  }
}

// ✅ Delete management
function* removeManagementFun({ payload }) {
  try {
    const response = yield deleteRequest(`management/${payload}`);
    if (response?.status === 200) {
      const res = yield getRequest('management');
      yield put(successManagement(res?.data));
      toast.success('Management member deleted successfully');
    } else {
      yield put(failedManagement(response));
    }
  } catch (error) {
    console.log(error);
    toast.error(error?.message || 'Failed to delete management member');
  }
}

// ✅ Add management
function* addManagementFun({ payload }) {
  try {
    const response = yield postRequest('management', payload);
    if (response?.status === 200) {
      yield put(successManagement(response?.data));
      toast.success('Management member added successfully');
    } else {
      yield put(failedManagement(response));
    }
  } catch (error) {
    console.log(error);
    toast.error(error?.message || 'Failed to add management member');
  }
}

// ✅ Update management
function* updateManagementFun({ payload }) {
  try {
    const headers = { 'Content-Type': 'multipart/form-data' };
    const response = yield patchRequest(`management/${payload.id}`, payload.data, headers);
    if (response?.status === 200) {
      yield put(successManagement(response?.data));
      toast.success('Management member updated successfully');
    } else {
      yield put(failedManagement(response));
    }
  } catch (error) {
    console.log(error);
    toast.error(error?.message || 'Failed to update management member');
  }
}
//management end



//infrastucture start
// GET ALL Infrastructures
function* getInfrastructuresFun() {
  try {
    const response = yield getRequest('infrastructure'); // API: /infrastructure
    if (response?.status === 200) {
     yield put(successInfrastructure(response.data.data));

    } else {
      yield put(failedInfrastructure(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to fetch infrastructures');
  }
}

// GET ONE Infrastructure
function* getOneInfrastructureFun({ payload }) {
  try {
    const response = yield getRequest(`infrastructure/one/${payload}`);
    if (response?.status === 200) {
      yield put(successInfrastructure(response.data));
    } else {
      yield put(failedInfrastructure(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to fetch infrastructure details');
  }
}

// ADD Infrastructure
function* addInfrastructureFun({ payload }) {
  try {
    const response = yield postRequest('infrastructure', payload);
    if (response?.status === 200) {
      const res = yield getRequest('infrastructure');
      yield put(successInfrastructure(res.data));
    } else {
      yield put(failedInfrastructure(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to add infrastructure');
  }
}

// UPDATE Infrastructure
function* updateInfrastructureFun({ payload }) {
  try {
    const headers = { 'Content-Type': 'multipart/form-data' };
    const response = yield patchRequest(
      `infrastructure/${payload.id}`,
      payload.data,
      headers
    );
    if (response?.status === 200) {
      const res = yield getRequest('infrastructure');
      yield put(successInfrastructure(res.data));
    } else {
      yield put(failedInfrastructure(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to update infrastructure');
  }
}

// DELETE Infrastructure
function* removeInfrastructureFun({ payload }) {
  try {
    const response = yield deleteRequest(`infrastructure/${payload}`);
    if (response?.status === 200) {
      const res = yield getRequest('infrastructure');
      yield put(successInfrastructure(res.data));
    } else {
      yield put(failedInfrastructure(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to delete infrastructure');
  }
}
//infrasture end


//news start 

function* getNewsFun() {
  try {
    const response = yield getRequest('news');
    if (response?.status === 200) {
      yield put(successNews(response?.data.data));
    } else {
      yield put(failedNews(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to fetch news');
  }
}

// GET SINGLE NEWS
function* getOneNewsFun({ payload }) {
  try {
    const response = yield getRequest(`news/one/${payload}`);
    if (response?.status === 200) {
      yield put(successNews(response?.data));
    } else {
      yield put(failedNews(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to fetch news details');
  }
}

// ADD NEWS
function* addNewsFun({ payload }) {
  try {
    const response = yield postRequest('news', payload);
    if (response?.status === 200) {
      const res = yield getRequest('news'); // refresh list after add
      yield put(successNews(res?.data));
    } else {
      yield put(failedNews(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to add news');
  }
}

// UPDATE NEWS
function* updateNewsFun({ payload }) {
  try {
    const headers = { 'Content-Type': 'multipart/form-data' };
    const response = yield patchRequest(`news/${payload.id}`, payload.data, headers);
    if (response?.status === 200) {
      const res = yield getRequest('news'); // refresh list after update
      yield put(successNews(res?.data));
    } else {
      yield put(failedNews(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to update news');
  }
}

// DELETE NEWS
function* removeNewsFun({ payload }) {
  try {
    const response = yield deleteRequest(`news/${payload}`);
    if (response?.status === 200) {
      const res = yield getRequest('news'); // refresh list after delete
      yield put(successNews(res?.data));
    } else {
      yield put(failedNews(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to delete news');
  }
}

//news End




// uniform start 
// ✅ Get All Uniforms
function* getUniformsFun() {
  try {
    const response = yield getRequest("uniforms");
    if (response?.status === 200) {
      yield put(successUniform(response?.data.data));
    } else {
      yield put(failedUniform(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Get One Uniform
function* getOneUniformFun({ payload }) {
  try {
    const response = yield getRequest(`uniforms/${payload}`);
    if (response?.status === 200) {
      yield put(successUniform(response?.data));
    } else {
      yield put(failedUniform(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Add Uniform
function* addUniformFun({ payload }) {
  try {
    const response = yield postRequest("uniforms", payload);
    if (response?.status === 200) {
      yield put(successUniform(response?.data));
    } else {
      yield put(failedUniform(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Update Uniform
function* updateUniformFun({ payload }) {
  try {
    const response = yield patchRequest(`uniforms/${payload.id}`, payload.data, {
      "Content-Type": "multipart/form-data",
    });
    if (response?.status === 200) {
      yield put(successUniform(response?.data));
    } else {
      yield put(failedUniform(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Remove Uniform
function* removeUniformFun({ payload }) {
  try {
    const response = yield deleteRequest(`uniforms/${payload}`);
    if (response?.status === 200) {
      const refresh = yield getRequest("uniforms");
      yield put(successUniform(refresh?.data));
    } else {
      yield put(failedUniform(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}
// uniform end 


//bus start
function* getBusesFun() {
  try {
    const response = yield getRequest("bus"); // /api/v1/bus
    if (response?.status === 200) {
      yield put(successBus(response?.data));
    } else {
      yield put(failedBus(response));
    }
  } catch (error) {
    console.error(error);
    toast(error.message);
  }
}

// ✅ Get One Bus
function* getOneBusFun({ payload }) {
  try {
    const response = yield getRequest(`bus/${payload}`);
    if (response?.status === 200) {
      yield put(successBus(response?.data));
    } else {
      yield put(failedBus(response));
    }
  } catch (error) {
    console.error(error);
    toast(error.message);
  }
}

// ✅ Add Bus
function* addBusFun({ payload }) {
  try {
    const response = yield postRequest("bus", payload);
    if (response?.status === 200) {
      yield put(successBus(response?.data));
    } else {
      yield put(failedBus(response));
    }
  } catch (error) {
    console.error(error);
    toast(error.message);
  }
}

// ✅ Update Bus
function* updateBusFun({ payload }) {
  try {
    const response = yield patchRequest(`bus/${payload.id}`, payload.data, {
      "Content-Type": "multipart/form-data",
    });
    if (response?.status === 200) {
      yield put(successBus(response?.data));
    } else {
      yield put(failedBus(response));
    }
  } catch (error) {
    console.error(error);
    toast(error.message);
  }
}

// ✅ Remove Bus
function* removeBusFun({ payload }) {
  try {
    const response = yield deleteRequest(`bus/${payload}`);
    if (response?.status === 200) {
      const refresh = yield getRequest("bus");
      yield put(successBus(refresh?.data));
    } else {
      yield put(failedBus(response));
    }
  } catch (error) {
    console.error(error);
    toast(error.message);
  }
}
//bus end

//examupdatead start
function* getExamUpdatesFun() {
  try {
    const response = yield getRequest("examupdate");
    if (response?.status === 200) {
      yield put(successExamupdate(response?.data));
    } else {
      yield put(failedExamupdate(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Get One Exam Update
function* getOneExamUpdateFun({ payload }) {
  try {
    const response = yield getRequest(`examupdate/${payload}`);
    if (response?.status === 200) {
      yield put(successExamupdate(response?.data));
    } else {
      yield put(failedExamupdate(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Add Exam Update
function* addExamUpdateFun({ payload }) {
  try {
    const response = yield postRequest("examupdate", payload);
    if (response?.status === 200) {
      yield put(successExamupdate(response?.data));
      toast.success("Exam update added successfully!");
    } else {
      yield put(failedExamupdate(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Update Exam Update
function* updateExamUpdateFun({ payload }) {
  try {
    const response = yield patchRequest(
      `examupdate/${payload.id}`,
      payload.data
    );

    if (response?.status === 200) {
      yield put(successExamupdate(response.data));
    } else {
      yield put(failedExamupdate(response));
    }
  } catch (error) {
    console.error(error);
    yield put(failedExamupdate(error.message));
  }
}

// ✅ Remove Exam Update
function* removeExamUpdateFun({ payload }) {
  try {
    const response = yield deleteRequest(`examupdate/${payload}`);
    if (response?.status === 200) {
      const refresh = yield getRequest("examupdate");
      yield put(successExamupdate(refresh?.data));
      toast.success("Exam update deleted successfully!");
    } else {
      yield put(failedExamupdate(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}
//examupdated end

//school notification start
function* getSchoolNotificationsFun() {
  try {
    const response = yield getRequest("schoolnotification");
    if (response?.status === 200) {
      yield put(successSchoolNotification(response?.data));
    } else {
      yield put(failedSchoolNotification(response));
    }
  } catch (error) {
    toast.error(error.message);
  }
}

// ✅ Get One
function* getOneSchoolNotificationFun({ payload }) {
  try {
    const response = yield getRequest(`schoolnotification/${payload}`);
    if (response?.status === 200) {
      yield put(successSchoolNotification(response?.data));
    } else {
      yield put(failedSchoolNotification(response));
    }
  } catch (error) {
    toast.error(error.message);
  }
}

// ✅ Add
function* addSchoolNotificationFun({ payload }) {
  try {
    const response = yield postRequest("schoolnotification", payload);
    if (response?.status === 200) {
      yield put(successSchoolNotification(response?.data));
    } else {
      yield put(failedSchoolNotification(response));
    }
  } catch (error) {
    toast.error(error.message);
  }
}

// ✅ Update
function* updateSchoolNotificationFun({ payload }) {
  try {
    const response = yield patchRequest(`schoolnotification/${payload.id}`, payload.data);
    if (response?.status === 200) {
      yield put(successSchoolNotification(response?.data));
    } else {
      yield put(failedSchoolNotification(response));
    }
  } catch (error) {
    toast.error(error.message);
  }
}

// ✅ Remove
function* removeSchoolNotificationFun({ payload }) {
  try {
    const response = yield deleteRequest(`schoolnotification/${payload}`);
    if (response?.status === 200) {
      const refresh = yield getRequest("schoolnotification");
      yield put(successSchoolNotification(refresh?.data));
    } else {
      yield put(failedSchoolNotification(response));
    }
  } catch (error) {
    toast.error(error.message);
  }
}

//school notification end

//highlight start
function* getHighlightFun() {
  try {
    const response = yield getRequest("highlight");
    if (response?.status === 200) {
      yield put(successHighlight(response.data));
    } else {
      yield put(failedHighlight(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || "Failed to fetch highlights");
  }
}

// GET single highlight
function* getOneHighlightFun({ payload }) {
  try {
    const response = yield getRequest(`highlight/${payload}`);
    if (response?.status === 200) {
      yield put(successHighlight(response.data));
    } else {
      yield put(failedHighlight(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || "Failed to fetch highlight details");
  }
}

// DELETE highlight
function* removeHighlightFun({ payload }) {
  try {
    const response = yield deleteRequest(`highlight/${payload}`);
    if (response?.status === 200) {
      const res = yield getRequest("highlight");
      yield put(successHighlight(res.data));
    } else {
      yield put(failedHighlight(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || "Failed to delete highlight");
  }
}

// ADD highlight
function* addHighlightFun({ payload }) {
  try {
    const response = yield postRequest("highlight", payload);
    if (response?.status === 200) {
      yield put(successHighlight(response.data));
    } else {
      yield put(failedHighlight(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || "Failed to add highlight");
  }
}

// UPDATE highlight
function* updateHighlightFun({ payload }) {
  try {
    const headers = { "Content-Type": "multipart/form-data" };
    const response = yield patchRequest(`highlight/${payload.id}`, payload.data, headers);
    if (response?.status === 200) {
      yield put(successHighlight(response.data));
    } else {
      yield put(failedHighlight(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || "Failed to update highlight");
  }
}
//highlight end



// start timetable 
// ================= WORKERS =================

// ✅ Get All TimeTables
function* getTimeTablesFun() {
  try {
    const response = yield getRequest("timetable");
    if (response?.status === 200) {
      yield put(successTimeTable(response?.data?.data));
    } else {
      yield put(failedTimeTable(response));
    }
  } catch (error) {
    toast.error(error.message);
  }
}
// ✅ Get One TimeTable
function* getOneTimeTableFun({ payload }) {
  try {
    const response = yield getRequest(`timetable/${payload}`); // /timetable/:id
    if (response?.status === 200) {
      yield put(successTimeTable(response?.data));
    } else {
      yield put(failedTimeTable(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Add TimeTable
function* addTimeTableFun({ payload }) {
  try {
    const response = yield postRequest("timetable", payload); // /timetable
    if (response?.status === 200) {
      yield put(successTimeTable(response?.data));
    } else {
      yield put(failedTimeTable(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Update TimeTable
function* updateTimeTableFun({ payload }) {
  try {
    const response = yield patchRequest(
      `timetable/${payload.id}`,
      payload.data,
      {
        "Content-Type": "multipart/form-data",
      }
    );
    if (response?.status === 200) {
      yield put(successTimeTable(response?.data));
    } else {
      yield put(failedTimeTable(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Remove TimeTable
function* removeTimeTableFun({ payload }) {
  try {
    const response = yield deleteRequest(`timetable/${payload}`);
    if (response?.status === 200) {
      const refresh = yield getRequest("timetable");
      yield put(successTimeTable(refresh?.data?.data));
    }
  } catch (error) {
    toast.error(error.message);
  }
}
// end timetable  


// fee stucture start 
function* getFeeStructuresFun() {
  try {
    const response = yield getRequest("feestucture");
    if (response?.status === 200) {
      yield put(successFeeStructure(response?.data));
    } else {
      yield put(failedFeeStructure(response));
    }
  } catch (error) {
    toast.error(error.message || "Failed to fetch fee structures");
  }
}

// ✅ Get One Fee Structure by ID
function* getOneFeeStructureFun({ payload }) {
  try {
    const response = yield getRequest(`feestucture/${payload}`);
    if (response?.status === 200) {
      yield put(successFeeStructure(response?.data));
    } else {
      yield put(failedFeeStructure(response));
    }
  } catch (error) {
    toast.error(error.message || "Failed to fetch fee structure");
  }
}

// ✅ Add Fee Structure
function* addFeeStructureFun({ payload }) {
  try {
    const response = yield postRequest("feestucture", payload);
    if (response?.status === 200) {
      yield put(successFeeStructure(response?.data));
      toast.success("Fee structure added successfully!");
    } else {
      yield put(failedFeeStructure(response));
      toast.error("Failed to add fee structure");
    }
  } catch (error) {
    toast.error(error.message || "Failed to add fee structure");
  }
}

// ✅ Update Fee Structure
function* updateFeeStructureFun({ payload }) {
  try {
    const response = yield patchRequest(`feestucture/${payload.id}`, payload.data);
    if (response?.status === 200) {
      yield put(successFeeStructure(response?.data));
      toast.success("Fee structure updated successfully!");
    } else {
      yield put(failedFeeStructure(response));
      toast.error("Failed to update fee structure");
    }
  } catch (error) {
    toast.error(error.message || "Failed to update fee structure");
  }
}

// ✅ Remove Fee Structure
function* removeFeeStructureFun({ payload }) {
  try {
    const response = yield deleteRequest(`feestucture/${payload}`);
    if (response?.status === 200) {
      // Refresh list after delete
      const refresh = yield getRequest("feestucture");
      yield put(successFeeStructure(refresh?.data));
      toast.success("Fee structure removed!");
    } else {
      yield put(failedFeeStructure(response));
      toast.error("Failed to remove fee structure");
    }
  } catch (error) {
    toast.error(error.message || "Failed to remove fee structure");
  }
}
// fee stucture end

// fee managemeny start 
function* getFeeManagementsFun() {
  try {
    const response = yield getRequest("feesmanagement"); // /api/v1/feesmanagement
    if (response?.status === 200) {
      yield put(successFeeManagement(response?.data.data));
    } else {
      yield put(failedFeeManagement(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

function* getOneFeeManagementFun({ payload }) {
  try {
    const response = yield getRequest(`feesmanagement/${payload}`); // /:id
    if (response?.status === 200) {
      yield put(successFeeManagement(response?.data));
    } else {
      yield put(failedFeeManagement(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

function* addFeeManagementFun({ payload }) {
  try {
    const response = yield postRequest("feesmanagement", payload);
    if (response?.status === 200) {
      yield put(successFeeManagement(response?.data));
      toast.success("Fee added successfully!");
    } else {
      yield put(failedFeeManagement(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

function* updateFeeManagementFun({ payload }) {
  try {
    const response = yield patchRequest(
      `feesmanagement/${payload.id}`,
      payload.data,
      {
        "Content-Type": "application/json",
      }
    );
    if (response?.status === 200) {
      yield put(successFeeManagement(response?.data));
      toast.success("Fee updated successfully!");
    } else {
      yield put(failedFeeManagement(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}


function* removeFeeManagementFun({ payload }) {
  try {
    const response = yield deleteRequest(`feesmanagement/${payload}`);
    if (response?.status === 200) {
      const refresh = yield getRequest("feesmanagement");
      yield put(successFeeManagement(refresh?.data));
      toast.success("Fee deleted successfully!");
    } else {
      yield put(failedFeeManagement(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// fee managemnet end 




// syablus start 
// ✅ Get all
function* getSyllabusesFun() {
  try {
    const response = yield getRequest('syllabus');
    if (response?.status === 200) yield put(successSyllabus(response.data.data));
    else yield put(failedSyllabus(response));
  } catch (error) {
    toast.error(error.message);
  }
}

// ✅ Get one
function* getOneSyllabusFun({ payload }) {
  try {
    const response = yield getRequest(`syllabus/${payload}`);
    if (response?.status === 200) yield put(successSyllabus(response.data));
    else yield put(failedSyllabus(response));
  } catch (error) {
    toast.error(error.message);
  }
}

// ✅ Add
function* addSyllabusFun({ payload }) {
  try {
    const response = yield postRequest('syllabus', payload);
    if (response?.status === 200) yield put(successSyllabus(response.data));
    else yield put(failedSyllabus(response));
  } catch (error) {
    toast.error(error.message);
  }
}

// ✅ Update
function* updateSyllabusFun({ payload }) {
  try {
    const response = yield patchRequest(`syllabus/${payload.id}`, payload.data);
    if (response?.status === 200) yield put(successSyllabus(response.data));
    else yield put(failedSyllabus(response));
  } catch (error) {
    toast.error(error.message);
  }
}

// ✅ Remove
function* removeSyllabusFun({ payload }) {
  try {
    const response = yield deleteRequest(`syllabus/${payload}`);
    if (response?.status === 200) {
      const refresh = yield getRequest('syllabus');
      yield put(successSyllabus(refresh?.data));
    } else yield put(failedSyllabus(response));
  } catch (error) {
    toast.error(error.message);
  }
}
// syblus end





//faqs start
function* getFaqsFun() {
  try {
    const response = yield getRequest("faq"); // /api/v1/faq
    if (response?.status === 200) {
      yield put(successFaq(response?.data));
    } else {
      yield put(failedFaq(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Get One FAQ
function* getOneFaqFun({ payload }) {
  try {
    const response = yield getRequest(`faq/${payload}`);
    if (response?.status === 200) {
      yield put(successFaq(response?.data));
    } else {
      yield put(failedFaq(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Add FAQ
function* addFaqFun({ payload }) {
  try {
    const response = yield postRequest("faq", payload);
    if (response?.status === 200) {
      yield put(successFaq(response?.data));
    } else {
      yield put(failedFaq(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Update FAQ
function* updateFaqFun({ payload }) {
  try {
    const response = yield patchRequest(`faq/${payload.id}`, payload.data);
    if (response?.status === 200) {
      yield put(successFaq(response?.data));
    } else {
      yield put(failedFaq(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Remove FAQ
function* removeFaqFun({ payload }) {
  try {
    const response = yield deleteRequest(`faq/${payload}`);
    if (response?.status === 200) {
      const refresh = yield getRequest("faq");
      yield put(successFaq(refresh?.data));
    } else {
      yield put(failedFaq(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}
//faqs end


//Banner Start
function* getBannerFun() {
  try {
    const response = yield getRequest('banner');
    if (response?.status == 200) {
      yield put(successBanner(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* getOneBannerFun({ payload }) {
  try {
    const response = yield getRequest(`banner/one/${payload}`);
    if (response?.status == 200) {
      yield put(successBanner(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* removeBannerFun({ payload }) {
  try {
    const response = yield deleteRequest(`banner/${payload}`);
    if (response?.status == 200) {
      const response = yield getRequest('banner', payload);
      yield put(successBanner(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* addBannerFun({ payload }) {
  try {
    const response = yield postRequest(`banner`, payload);
    if (response?.status == 200) {
      yield put(successBanner(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* updateBannerFun({ payload }) {
  try {
    const response = yield patchRequest(`banner/${payload.id}`, payload.data);
    if (response?.status == 200) {
      yield put(successBanner(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

//Banner End 

//events start
function* getEventFun() {
  try {
    const response = yield getRequest('events');
    if (response?.status === 200) {
      yield put(successEvent(response?.data.data));
    } else {
      yield put(failedEvent(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to fetch events');
  }
}

// GET single event
function* getOneEventFun({ payload }) {
  try {
    const response = yield getRequest(`events/one/${payload}`);
    if (response?.status === 200) {
      yield put(successEvent(response?.data));
    } else {
      yield put(failedEvent(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to fetch event details');
  }
}

// DELETE event
function* removeEventFun({ payload }) {
  try {
    const response = yield deleteRequest(`events/${payload}`);
    if (response?.status === 200) {
      const res = yield getRequest('events');
      yield put(successEvent(res?.data));
    } else {
      yield put(failedEvent(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to delete event');
  }
}

// ADD event
function* addEventFun({ payload }) {
  try {
    const response = yield postRequest(`events`, payload);
    if (response?.status === 200) {
      yield put(successEvent(response?.data));
    } else {
      yield put(failedEvent(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to add event');
  }
}

// UPDATE event
function* updateEventFun({ payload }) {
  try {
    const headers = { 'Content-Type': 'multipart/form-data' };
    const response = yield patchRequest(`events/${payload.id}`, payload.data, headers);
    if (response?.status === 200) {
      yield put(successEvent(response?.data));
    } else {
      yield put(failedEvent(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to update event');
  }
}

//events end

//teacher 
function* getTeacherFun() {
  try {
    const res = yield getRequest('teacher');
    if (res?.status === 200) yield put(successTeacher(res.data));
    else yield put(failedTeacher(res));
  } catch (e) {
    toast.error(e.message || 'Fetch error');
    yield put(failedTeacher(e.message));
  }
}

function* getOneTeacherFun({ payload }) {
  try {
    const res = yield getRequest(`teacher/one/${payload}`);
    if (res?.status === 200) yield put(successTeacher(res.data));
    else yield put(failedTeacher(res));
  } catch (e) {
    toast.error(e.message || 'Fetch error');
    yield put(failedTeacher(e.message));
  }
}



function* removeTeacherFun({ payload }) {
  try {
    const res = yield deleteRequest(`teacher/${payload}`);
    if (res?.status === 200) {
      const list = yield getRequest('teacher');
      yield put(successTeacher(list.data));
    } else {
      yield put(failedTeacher(res));
    }
  } catch (e) {
    toast.error(e.message || 'Delete failed');
    yield put(failedTeacher(e.message));
  }
}
// ✅ keep just one
function* addTeacherFun({ payload }) {
  try {
    const response = yield postRequest('teacher', payload);
    if (response?.status === 200) {
      yield put(successTeacher(response.data));
    } else {
      yield put(failedTeacher(response?.data?.message || 'Failed to add teacher'));
    }
  } catch (e) {
    yield put(failedTeacher(e.message));
  }
}


// UPDATE teacher
function* updateTeacherFun({ payload }) {
  try {
    const headers = { 'Content-Type': 'multipart/form-data' };
    const response = yield patchRequest(`teacher/${payload.id}`, payload.data, headers);
    if (response?.status === 200) {
      yield put(successTeacher(response?.data));
    } else {
      yield put(failedTeacher(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to update teacher');
  }
}
//teacher end


//top student 
// GET ALL TopStudents
function* getTopStudentsFun() {
  try {
    const response = yield getRequest('topstudent'); // API: /topstudent
    if (response?.status === 200) {
      yield put(successTopStudent(response.data.data));
    } else {
      yield put(failedTopStudent(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to fetch top students');
  }
}

// GET ONE TopStudent
function* getOneTopStudentFun({ payload }) {
  try {
    const response = yield getRequest(`topstudent/one/${payload}`);
    if (response?.status === 200) {
      yield put(successTopStudent(response.data));
    } else {
      yield put(failedTopStudent(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to fetch top student details');
  }
}

// ADD TopStudent
function* addTopStudentFun({ payload }) {
  try {
    const response = yield postRequest('topstudent', payload);
    if (response?.status === 200) {
      const res = yield getRequest('topstudent');
      yield put(successTopStudent(res.data));
    } else {
      yield put(failedTopStudent(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to add top student');
  }
}

// UPDATE TopStudent
function* updateTopStudentFun({ payload }) {
  try {
    const headers = { 'Content-Type': 'multipart/form-data' };
    const response = yield patchRequest(
      `topstudent/${payload.id}`,
      payload.data,
      headers
    );
    if (response?.status === 200) {
      const res = yield getRequest('topstudent');
      yield put(successTopStudent(res.data));
    } else {
      yield put(failedTopStudent(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to update top student');
  }
}

// DELETE TopStudent
function* removeTopStudentFun({ payload }) {
  try {
    const response = yield deleteRequest(`topstudent/${payload}`);
    if (response?.status === 200) {
      const res = yield getRequest('topstudent');
      yield put(successTopStudent(res.data));
    } else {
      yield put(failedTopStudent(response));
    }
  } catch (error) {
    console.log(error);
    toast(error?.message || 'Failed to delete top student');
  }
}
//end top student 

// ✅ Get Academic Calendars
function* getAcademicCalendarsFun() {
  try {
    const response = yield getRequest("academic-calendar");
    if (response?.status === 200) {
      yield put(successAcademicCalendar(response?.data.data));
    } else {
      yield put(failedAcademicCalendar(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Get One Academic Calendar
function* getOneAcademicCalendarFun({ payload }) {
  try {
    const response = yield getRequest(`academic-calendar/${payload}`);
    if (response?.status === 200) {
      yield put(successAcademicCalendar(response?.data));
    } else {
      yield put(failedAcademicCalendar(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Add Academic Calendar
function* addAcademicCalendarFun({ payload }) {
  try {
    const response = yield postRequest("academic-calendar", payload);
    if (response?.status === 200) {
      yield put(successAcademicCalendar(response?.data));
      toast.success("Academic Calendar added successfully!");
    } else {
      yield put(failedAcademicCalendar(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Update Academic Calendar
function* updateAcademicCalendarFun({ payload }) {
  try {
    const response = yield patchRequest(
      `academic-calendar/${payload.id}`,
      payload.data
    );
    if (response?.status === 200) {
      yield put(successAcademicCalendar(response?.data));
      toast.success("Academic Calendar updated successfully!");
    } else {
      yield put(failedAcademicCalendar(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Remove Academic Calendar
function* removeAcademicCalendarFun({ payload }) {
  try {
    const response = yield deleteRequest(`academic-calendar/${payload}`);
    if (response?.status === 200) {
      const refresh = yield getRequest("academic-calendar");
      yield put(successAcademicCalendar(refresh?.data));
      toast.success("Academic Calendar deleted successfully!");
    } else {
      yield put(failedAcademicCalendar(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}  
 

// statt 
function* getStaffSalariesFun() {
  try {
    const response = yield getRequest("staff-salary"); // api/v1/staff-salary
    if (response?.status === 200) {
      yield put(successStaffSalary(response?.data.data));
    } else {
      yield put(failedStaffSalary(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

function* getOneStaffSalaryFun({ payload }) {
  try {
    const response = yield getRequest(`staff-salary/${payload}`);
    if (response?.status === 200) {
      yield put(successStaffSalary(response?.data.data));
    } else {
      yield put(failedStaffSalary(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}
function* addStaffSalaryFun({ payload }) {
  try {
    const response = yield postRequest("staff-salary", payload);
    if (response?.status === 200 || response?.status === 201) {
      yield put(successStaffSalary(response?.data.data));
      toast.success("Salary added successfully");
    } else {
      yield put(failedStaffSalary(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}
function* updateStaffSalaryFun({ payload }) {
  try {
    const response = yield patchRequest(
      `staff-salary/${payload.id}`,
      payload.data,
      { "Content-Type": "application/json" }
    );

    if (response?.status === 200) {
      yield put(successStaffSalary(response?.data.data));
      toast.success("Salary updated successfully");
    } else {
      yield put(failedStaffSalary(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}
function* removeStaffSalaryFun({ payload }) {
  try {
    const response = yield deleteRequest(`staff-salary/${payload}`);
    if (response?.status === 200) {
      const refresh = yield getRequest("staff-salary");
      yield put(successStaffSalary(refresh?.data.data));
      toast.success("Salary removed successfully");
    } else {
      yield put(failedStaffSalary(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}


// ================= STAFF START =================

// ✅ Fetch all staff
function* getStaffFun() {
  try {
    const response = yield getRequest("staff");
    if (response?.status === 200) {
      yield put(successStaff(response?.data?.data));
    } else {
      yield put(failedStaff(response));
    }
  } catch (error) {
    console.log(error);
    toast.error(error?.message || "Failed to fetch staff list");
  }
}

// ✅ Fetch single staff
function* getOneStaffFun({ payload }) {
  try {
    const response = yield getRequest(`staff/${payload}`);
    if (response?.status === 200) {
      yield put(successStaff(response?.data?.data));
    } else {
      yield put(failedStaff(response));
    }
  } catch (error) {
    console.log(error);
    toast.error(error?.message || "Failed to fetch staff details");
  }
}

// ✅ Delete staff
function* removeStaffFun({ payload }) {
  try {
    const response = yield deleteRequest(`staff/${payload}`);
    if (response?.status === 200) {
      const res = yield getRequest("staff");
      yield put(successStaff(res?.data?.data));
      toast.success("Staff deleted successfully");
    } else {
      yield put(failedStaff(response));
    }
  } catch (error) {
    console.log(error);
    toast.error(error?.message || "Failed to delete staff");
  }
}

// ✅ Add staff
function* addStaffFun({ payload }) {
  try {
    const response = yield postRequest("staff", payload);
    if (response?.status === 200 || response?.status === 201) {
      yield put(successStaff(response?.data?.data));
      toast.success("Staff added successfully");
    } else {
      yield put(failedStaff(response));
    }
  } catch (error) {
    console.log(error);
    toast.error(error?.message || "Failed to add staff");
  }
}

// ✅ Update staff
function* updateStaffFun({ payload }) {
  try {
    const headers = { "Content-Type": "multipart/form-data" };
    const response = yield patchRequest(
      `staff/${payload.id}`,
      payload.data,
      headers
    );
    if (response?.status === 200) {
      yield put(successStaff(response?.data?.data));
      toast.success("Staff updated successfully");
    } else {
      yield put(failedStaff(response));
    }
  } catch (error) {
    console.log(error);
    toast.error(error?.message || "Failed to update staff");
  }
}

// ================= STAFF END =================
 

//start acdemisection
// ✅ Get All Academic Sections
function* getAcademicSectionsFun() {
  try {
    const response = yield getRequest("academicsection");
    if (response?.status === 200) {
      yield put(successAcademicSection(response?.data.data));
    } else {
      yield put(failedAcademicSection(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Get One Academic Section
function* getOneAcademicSectionFun({ payload }) {
  try {
    const response = yield getRequest(`academicsection/${payload}`);
    if (response?.status === 200) {
      yield put(successAcademicSection(response?.data));
    } else {
      yield put(failedAcademicSection(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Add Academic Section
function* addAcademicSectionFun({ payload }) {
  try {
    const response = yield postRequest("academicsection", payload);
    if (response?.status === 200) {
      yield put(successAcademicSection(response?.data));
      toast.success("Academic Section added successfully!");
    } else {
      yield put(failedAcademicSection(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Update Academic Section
function* updateAcademicSectionFun({ payload }) {
  try {
    const response = yield patchRequest(
      `academicsection/${payload.id}`,
      payload.data
    );
    if (response?.status === 200) {
      yield put(successAcademicSection(response?.data));
      toast.success("Academic Section updated successfully!");
    } else {
      yield put(failedAcademicSection(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

// ✅ Remove Academic Section
function* removeAcademicSectionFun({ payload }) {
  try {
    const response = yield deleteRequest(`academicsection/${payload}`);
    if (response?.status === 200) {
      const refresh = yield getRequest("academicsection");
      yield put(successAcademicSection(refresh?.data));
      toast.success("Academic Section deleted successfully!");
    } else {
      yield put(failedAcademicSection(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}
//end acadmic section

 


// start
/* ================= GET ALL ================= */
function* getStudentsFun() {
  try {
    const response = yield getRequest("students"); // /api/students
    if (response?.status === 200) {
      yield put(successStudent(response?.data.data));
    } else {
      yield put(failedStudent(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

/* ================= GET ONE ================= */
function* getOneStudentFun({ payload }) {
  try {
    const response = yield getRequest(`students/${payload}`);
    if (response?.status === 200) {
      yield put(successStudent(response?.data.data));
    } else {
      yield put(failedStudent(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

/* ================= ADD ================= */
function* addStudentFun({ payload }) {
  try {
    const response = yield postRequest("students", payload);
    if (response?.status === 200 || response?.status === 201) {
      yield put(successStudent(response?.data.data));
    } else {
      yield put(failedStudent(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

/* ================= UPDATE ================= */
function* updateStudentFun({ payload }) {
  try {
    const response = yield patchRequest(
      `students/${payload.id}`,
      payload.data,
      { "Content-Type": "multipart/form-data" }
    );

    if (response?.status === 200) {
      yield put(successStudent(response?.data.data));
    } else {
      yield put(failedStudent(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}

/* ================= DELETE ================= */
function* removeStudentFun({ payload }) {
  try {
    const response = yield deleteRequest(`students/${payload}`);
    if (response?.status === 200) {
      const refresh = yield getRequest("students");
      yield put(successStudent(refresh?.data.data));
    } else {
      yield put(failedStudent(response));
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message);
  }
}
// End 




//Ourteam Start
function* getOurteamFun() {
  try {
    const response = yield getRequest('ourteam');
    if (response?.status == 200) {
      yield put(successOurteam(response?.data));
    } else {
      yield put(failedOurteam(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* getOneOurteamFun({ payload }) {
  try {
    const response = yield getRequest(`ourteam/one/${payload}`);
    if (response?.status == 200) {
      yield put(successOurteam(response?.data));
    } else {
      yield put(failedOurteam(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* removeOurteamFun({ payload }) {
  try {
    const response = yield deleteRequest(`ourteam/${payload}`);
    if (response?.status == 200) {
      const response = yield getRequest('ourteam', payload);
      yield put(successOurteam(response?.data));
    } else {
      yield put(failedOurteam(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* addOurteamFun({ payload }) {
  try {
    const response = yield postRequest(`ourteam`, payload);
    if (response?.status == 200) {
      yield put(successOurteam(response?.data));
    } else {
      yield put(failedOurteam(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* updateOurteamFun({ payload }) {
  try {
    let header = {
      'Content-Type': 'multipart/form-data'
    }
    const response = yield patchRequest(`ourteam/${payload.id}`, payload.data, header);
    if (response?.status == 200) {
      yield put(successOurteam(response?.data));
    } else {
      yield put(failedOurteam(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

//Ourteam End 

//start awards
// ✅ Get All Awards
function* getAwardsFun() {
  try {
    const response = yield getRequest("awards");  // /api/v1/awards
    if (response?.status === 200) {
      yield put(successAward(response?.data.data));
    } else {
      yield put(failedAward(response));
    }
  } catch (error) {
    console.error(error);
    toast(error.message);
  }
}

// ✅ Get One Award
function* getOneAwardFun({ payload }) {
  try {
    const response = yield getRequest(`awards/${payload}`); // /awards/:id
    if (response?.status === 200) {
      yield put(successAward(response?.data));
    } else {
      yield put(failedAward(response));
    }
  } catch (error) {
    console.error(error);
    toast(error.message);
  }
}

// ✅ Add Award
function* addAwardFun({ payload }) {
  try {
    const response = yield postRequest("awards", payload); // /awards
    if (response?.status === 200) {
      yield put(successAward(response?.data.data));
    } else {
      yield put(failedAward(response));
    }
  } catch (error) {
    console.error(error);
    toast(error.message);
  }
}

// ✅ Update Award
function* updateAwardFun({ payload }) {
  try {
    const response = yield patchRequest(`awards/${payload.id}`, payload.data, {
      "Content-Type": "multipart/form-data",
    });
    if (response?.status === 200) {
      yield put(successAward(response?.data));
    } else {
      yield put(failedAward(response));
    }
  } catch (error) {
    console.error(error);
    toast(error.message);
  }
}

// ✅ Remove Award
function* removeAwardFun({ payload }) {
  try {
    const response = yield deleteRequest(`awards/${payload}`); // /awards/:id
    if (response?.status === 200) {
      const refresh = yield getRequest("awards"); // refresh list
      yield put(successAward(refresh?.data));
    } else {
      yield put(failedAward(response));
    }
  } catch (error) {
    console.error(error);
    toast(error.message);
  }
}


//end awards


//holiday start
function* getHolidaysFun() {
  try {
    const response = yield getRequest("holidays");  // /api/v1/holidays
    if (response?.status === 200) {
      yield put(successHoliday(response?.data));
    } else {
      yield put(failedHoliday(response));
    }
  } catch (error) {
    console.error(error);
    toast(error.message);
  }
}

// ✅ Get One Holiday
function* getOneHolidayFun({ payload }) {
  try {
    const response = yield getRequest(`holidays/${payload}`); // /holidays/:id
    if (response?.status === 200) {
      yield put(successHoliday(response?.data));
    } else {
      yield put(failedHoliday(response));
    }
  } catch (error) {
    console.error(error);
    toast(error.message);
  }
}

// ✅ Add Holiday
function* addHolidayFun({ payload }) {
  try {
    const response = yield postRequest("holidays", payload); // /holidays
    if (response?.status === 200) {
      yield put(successHoliday(response?.data));
    } else {
      yield put(failedHoliday(response));
    }
  } catch (error) {
    console.error(error);
    toast(error.message);
  }
}

// ✅ Update Holiday
function* updateHolidayFun({ payload }) {
  try {
    const response = yield patchRequest(`holidays/${payload.id}`, payload.data, {
      "Content-Type": "multipart/form-data",
    });
    if (response?.status === 200) {
      yield put(successHoliday(response?.data));
    } else {
      yield put(failedHoliday(response));
    }
  } catch (error) {
    console.error(error);
    toast(error.message);
  }
}

// ✅ Remove Holiday
function* removeHolidayFun({ payload }) {
  try {
    const response = yield deleteRequest(`holidays/${payload}`); // /holidays/:id
    if (response?.status === 200) {
      const refresh = yield getRequest("holidays"); // refresh list
      yield put(successHoliday(refresh?.data));
    } else {
      yield put(failedHoliday(response));
    }
  } catch (error) {
    console.error(error);
    toast(error.message);
  }
}
//hooiday end 

//boardmassge start
// ================= GET ALL =================
function* getBoardMessagesFun() {
  try {
    const response = yield getRequest("boardmassage");
    if (response?.status === 200) {
      yield put(successBoardMessage(response.data.data));
    } else {
      yield put(failedBoardMessage(response));
    }
  } catch (error) {
    console.log(error);
    toast.error(error.message);
  }
}

// ================= GET ONE =================
function* getOneBoardMessageFun({ payload }) {
  try {
    const response = yield getRequest(`boardmassage/${payload}`);
    if (response?.status === 200) {
      yield put(successBoardMessage(response.data));
    } else {
      yield put(failedBoardMessage(response));
    }
  } catch (error) {
    console.log(error);
    toast.error(error.message);
  }
}

// ================= ADD =================
function* addBoardMessageFun({ payload }) {
  try {
    const response = yield postRequest(
      "boardmassage",
      payload,
      { "Content-Type": "multipart/form-data" }
    );

    if (response?.status === 200) {
      yield put(successBoardMessage(response.data));
    } else {
      yield put(failedBoardMessage(response));
    }
  } catch (error) {
    toast.error(error.message);
  }
}


// ================= UPDATE =================
function* updateBoardMessageFun({ payload }) {
  try {
    const response = yield patchRequest(
      `boardmassage/${payload.id}`,
      payload.data
    );
    if (response?.status === 200) {
      yield put(successBoardMessage(response.data));
      toast.success("Board message updated successfully");
    } else {
      yield put(failedBoardMessage(response));
    }
  } catch (error) {
    console.log(error);
    toast.error(error.message);
  }
}

// ================= DELETE =================
function* removeBoardMessageFun({ payload }) {
  try {
    const response = yield deleteRequest(`boardmassage/${payload}`);
    if (response?.status === 200) {
      const refresh = yield getRequest("boardmassage");
      yield put(successBoardMessage(refresh.data));
      toast.success("Board message deleted");
    } else {
      yield put(failedBoardMessage(response));
    }
  } catch (error) {
    console.log(error);
    toast.error(error.message);
  }
}
//boardmassage end


// customer start
function* addCustomerFun({ payload }) {
  try {
    const response = yield postRequest(`customer`, payload);
    if (response?.status == 200) {
      yield put(successCustomer(response?.data));
    } else {
      yield put(failedOurteam(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}


function* getCustomerFun() {
  try {
    const response = yield getRequest('customer');
    if (response?.status == 200) {
      yield put(successCustomer(response?.data));
    } else {
      yield put(failedOurteam(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* removeCustomerFun({ payload }) {
  try {
    const response = yield deleteRequest(`customer/${payload}`);
    if (response?.status == 200) {
      const response = yield getRequest('customer', payload);
      yield put(successCustomer(response?.data));
    } else {
      yield put(failedOurteam(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* getOneCustomerFun({ payload }) {
  try {
    const response = yield getRequest(`customer/one/${payload}`);
    if (response?.status == 200) {
      yield put(successCustomer(response?.data));
    } else {
      yield put(failedOurteam(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* updateCustomerFun({ payload }) {
  try {
    let header = {
      'Content-Type': 'multipart/form-data'
    }
    const response = yield patchRequest(`customer/${payload.id}`, payload.data, header);
    if (response?.status == 200) {
      yield put(successCustomer(response?.data));
    } else {
      yield put(failedOurteam(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* searchByMobileFun({ payload }) {
  try {
    const response = yield getRequest(`customer/search?name=${payload}`);
    if (response?.status == 200) {
      yield put(successCustomer(response?.data));
    } else {
      yield put(failedContactUs(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

// customer end

// order list DB start
function* addOrderListDBFun({ payload }) {
  try {
    const response = yield postRequest(`order`, payload);
    if (response?.status == 200) {
      yield put(successOrderListDB(response?.data));
    } else {
      yield put(failedOrderListDB(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* getOrderListDBFun() {
  try {
    const response = yield getRequest('order');
    if (response?.status == 200) {
      yield put(successOrderListDB(response?.data));
    } else {
      yield put(failedOrderListDB(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

function* getOrderDeatilsDBFun({ payload }) {
  try {
    const response = yield getRequest(`order/order_details/${payload}`);
    if (response?.status == 200) {
      yield put(successOrderListDB(response?.data));
    } else {
      yield put(failedOrderListDB(response));
    }
  } catch (error) {
    console.log(error)
    toast('resposnse.message')
  }
}

// Fetch resume
function* getResumeFun({ payload }) {
  try {
    const response = yield getRequest('internship', payload);
    if (response?.status == 200) {
      yield put(successResume(response?.data));
    } else {
      yield put(failedResume(response?.data));
      toast(response?.data?.message || 'Failed to fetch resume');
    }
  } catch (error) {
    console.log(error);
    toast(error.response?.data?.message || error.message);
  }
}


// Fetch Dashboard Data
function* getDashboardDataaFun({ payload }) {
  try {
    const response = yield getRequest('dashboard', payload);
    if (response?.status == 200) {
      yield put(successResume(response?.data));
    } else {
      yield put(failedResume(response?.data));
      toast(response?.data?.message || 'Failed to fetch dashboard data');
    }
  } catch (error) {
    console.log(error);
    toast(error.response?.data?.message || error.message);
  }
}

// Remove resume
function* removeResumeFun({ payload }) {
  try {
    const deleteResponse = yield deleteRequest(`internship/${payload}`);
    if (deleteResponse?.status >= 200 && deleteResponse?.status < 300) {
      yield getResumeFun({ payload }); // ✅ refresh after deletion
      toast('resume deleted successfully');
    } else {
      yield put(failedResume(deleteResponse?.data));
      toast(deleteResponse?.data?.message || 'Failed to delete appointment');
    }
  } catch (error) {
    console.log(error);
    toast(error.response?.data?.message || error.message);
  }
}


// function* removeAppointmentFun({ payload }) {
//   try {
//     const deleteResponse = yield deleteRequest(`appointments/${payload}`);
//     if (deleteResponse?.status == 200) {
//       const appointmentsResponse = yield getRequest('appointments');
//       yield put(successAppointment(appointmentsResponse?.data));
//     } else {
//       yield put(failedAppointment(deleteResponse?.data));
//       toast(deleteResponse?.data?.message || 'Failed to delete appointment');
//     }
//   } catch (error) {
//     console.log(error);
//     toast(error.response?.data?.message || error.message);
//   }
// }



// appointemnt
// order list db end 


// Generator function
export function* watchGetUser() {
  yield takeLatest(signin, signinUser);
  yield takeLatest(signup, signupUser);

  // contact us
  yield takeLatest(getContactUs, getContactUsFun);
  yield takeLatest(getDashboardData, getDashboardDataFun);
  yield takeLatest(removeContactUs, removeContactUsFun);

  //admission
  yield takeLatest(getAdmissions, getAdmissionsFun);
  yield takeLatest(removeAdmission, removeAdmissionFun);

  // resume
  yield takeLatest(getResume.type, getResumeFun);
  yield takeLatest(removeResume.type, removeResumeFun);
  yield takeLatest(getDashboardDataa, getDashboardDataaFun);


  //Enquire
  yield takeLatest(getEnquire, getEnquireFun);
  yield takeLatest(removeEnquire, removeEnquireFun);

  yield takeLatest(addProduct, addProductFun);
  yield takeLatest(getProduct, getProductFun);
  yield takeLatest(getOneProduct, getOneProductFun);
  yield takeLatest(searchProductByName, searchProductByNameFun);
  yield takeLatest(removeProduct, removeProductFun);
  yield takeLatest(updateProduct, updateProductFun);

  //gallery
  yield takeLatest(addGallery, addGalleryFun);
  yield takeLatest(getGallery, getGalleryFun);
  yield takeLatest(removeGallery, removeGalleryFun);
  yield takeLatest(getOneGallery, getOneGalleryFun);
  yield takeLatest(updateGallery, updateGalleryFun);

  //media
  yield takeLatest(addMedia, addMediaFun);
  yield takeLatest(getMedia, getMediaFun);
  yield takeLatest(removeMedia, removeMediaFun);
  yield takeLatest(getOneMedia, getOneMediaFun);
  yield takeLatest(updateMedia, updateMediaFun);

  //Banner
  yield takeLatest(addBanner, addBannerFun);
  yield takeLatest(getBanner, getBannerFun);
  yield takeLatest(removeBanner, removeBannerFun);
  yield takeLatest(getOneBanner, getOneBannerFun);
  yield takeLatest(updateBanner, updateBannerFun);

  //Our Team
  yield takeLatest(addOurteam, addOurteamFun);
  yield takeLatest(getOurteam, getOurteamFun);
  yield takeLatest(removeOurteam, removeOurteamFun);
  yield takeLatest(getOneOurteam, getOneOurteamFun);
  yield takeLatest(updateOurteam, updateOurteamFun);

  //holiday
  yield takeLatest(getHolidays, getHolidaysFun);
  yield takeLatest(getOneHoliday, getOneHolidayFun);
  yield takeLatest(addHoliday, addHolidayFun);
  yield takeLatest(updateHoliday, updateHolidayFun);
  yield takeLatest(removeHoliday, removeHolidayFun);

  //awards
  yield takeLatest(addAward, addAwardFun);
  yield takeLatest(getAwards, getAwardsFun);
  yield takeLatest(removeAward, removeAwardFun);
  yield takeLatest(getOneAward, getOneAwardFun);
  yield takeLatest(updateAward, updateAwardFun);


  // teacher 
  yield takeLatest(getTeacher, getTeacherFun);
  yield takeLatest(getOneTeacher, getOneTeacherFun);
  yield takeLatest(addTeacher, addTeacherFun);
  yield takeLatest(updateTeacher, updateTeacherFun);
  yield takeLatest(removeTeacher, removeTeacherFun);

  yield takeLatest(addStudent, addStudentFun);
  yield takeLatest(getStudents, getStudentsFun);
  yield takeLatest(removeStudent, removeStudentFun);
  yield takeLatest(getOneStudent, getOneStudentFun);
  yield takeLatest(updateStudent, updateStudentFun);



  // Career 
  yield takeLatest(getCareer, getCareerFun);
  yield takeLatest(removeCareer, removeCareerFun);

  //Customer
  yield takeLatest(addCustomer, addCustomerFun);
  yield takeLatest(getCustomer, getCustomerFun);
  yield takeLatest(removeCustomer, removeCustomerFun);
  yield takeLatest(getOneCustomer, getOneCustomerFun);
  yield takeLatest(updateCustomer, updateCustomerFun);
  yield takeLatest(searchByMobile, searchByMobileFun);

  yield takeLatest(getCareer, getCareerFun);
  yield takeLatest(removeCareer, removeCareerFun);

  // order DB
  yield takeLatest(addOrderListDB, addOrderListDBFun);
  yield takeLatest(getOrderListDB, getOrderListDBFun);
  yield takeLatest(getOrderDeatilsDB, getOrderDeatilsDBFun);
  yield takeLatest(updateOrderListDB, updateOrderAPI);


  //events
  yield takeLatest(getEvent, getEventFun);
  yield takeLatest(getOneEvent, getOneEventFun);
  yield takeLatest(removeEvent, removeEventFun);
  yield takeLatest(addEvent, addEventFun);
  yield takeLatest(updateEvent, updateEventFun);

  //news DB
  yield takeLatest(getNews, getNewsFun);
  yield takeLatest(getOneNews, getOneNewsFun);
  yield takeLatest(addNews, addNewsFun);
  yield takeLatest(updateNews, updateNewsFun);
  yield takeLatest(removeNews, removeNewsFun);

  yield takeLatest(getUniforms, getUniformsFun);
  yield takeLatest(getOneUniform, getOneUniformFun);
  yield takeLatest(addUniform, addUniformFun);
  yield takeLatest(updateUniform, updateUniformFun);
  yield takeLatest(removeUniform, removeUniformFun);


  yield takeLatest(getBuses, getBusesFun);
  yield takeLatest(getOneBus, getOneBusFun);
  yield takeLatest(addBus, addBusFun);
  yield takeLatest(updateBus, updateBusFun);
  yield takeLatest(removeBus, removeBusFun);

  yield takeLatest(getHighlight, getHighlightFun);
  yield takeLatest(getOneHighlight, getOneHighlightFun);
  yield takeLatest(removeHighlight, removeHighlightFun);
  yield takeLatest(addHighlight, addHighlightFun);
  yield takeLatest(updateHighlight, updateHighlightFun);

  yield takeLatest(getFaqs, getFaqsFun);
  yield takeLatest(getOneFaq, getOneFaqFun);
  yield takeLatest(addFaq, addFaqFun);
  yield takeLatest(updateFaq, updateFaqFun);
  yield takeLatest(removeFaq, removeFaqFun);



  yield takeLatest(getTopStudents, getTopStudentsFun);
  yield takeLatest(getOneTopStudent, getOneTopStudentFun);
  yield takeLatest(addTopStudent, addTopStudentFun);
  yield takeLatest(updateTopStudent, updateTopStudentFun);
  yield takeLatest(removeTopStudent, removeTopStudentFun);

  yield takeLatest(getInfrastructures, getInfrastructuresFun);
  yield takeLatest(getOneInfrastructure, getOneInfrastructureFun);
  yield takeLatest(addInfrastructure, addInfrastructureFun);
  yield takeLatest(updateInfrastructure, updateInfrastructureFun);
  yield takeLatest(removeInfrastructure, removeInfrastructureFun);

  yield takeLatest(getManagement, getManagementFun);
  yield takeLatest(getOneManagement, getOneManagementFun);
  yield takeLatest(addManagement, addManagementFun);
  yield takeLatest(updateManagement, updateManagementFun);
  yield takeLatest(removeManagement, removeManagementFun);

  yield takeLatest(getExamupdates, getExamUpdatesFun);
  yield takeLatest(getOneExamupdate, getOneExamUpdateFun);
  yield takeLatest(addExamupdate, addExamUpdateFun);
  yield takeLatest(updateExamupdate, updateExamUpdateFun);
  yield takeLatest(removeExamupdate, removeExamUpdateFun);

  yield takeLatest(getSchoolNotifications, getSchoolNotificationsFun);
  yield takeLatest(getOneSchoolNotification, getOneSchoolNotificationFun);
  yield takeLatest(addSchoolNotification, addSchoolNotificationFun);
  yield takeLatest(updateSchoolNotification, updateSchoolNotificationFun);
  yield takeLatest(removeSchoolNotification, removeSchoolNotificationFun);

  yield takeLatest(getSyllabuses, getSyllabusesFun);
  yield takeLatest(getOneSyllabus, getOneSyllabusFun);
  yield takeLatest(addSyllabus, addSyllabusFun);
  yield takeLatest(updateSyllabus, updateSyllabusFun);
  yield takeLatest(removeSyllabus, removeSyllabusFun);

  yield takeLatest(getFeeManagements, getFeeManagementsFun);
  yield takeLatest(getOneFeeManagement, getOneFeeManagementFun);
  yield takeLatest(addFeeManagement, addFeeManagementFun);
  yield takeLatest(updateFeeManagement, updateFeeManagementFun);
  yield takeLatest(removeFeeManagement, removeFeeManagementFun);


  yield takeLatest(getFeeStructures, getFeeStructuresFun);
  yield takeLatest(getOneFeeStructure, getOneFeeStructureFun);
  yield takeLatest(addFeeStructure, addFeeStructureFun);
  yield takeLatest(updateFeeStructure, updateFeeStructureFun);
  yield takeLatest(removeFeeStructure, removeFeeStructureFun);

  yield takeLatest(getBoardMessages, getBoardMessagesFun);
  yield takeLatest(getOneBoardMessage, getOneBoardMessageFun);
  yield takeLatest(addBoardMessage, addBoardMessageFun);
  yield takeLatest(updateBoardMessage, updateBoardMessageFun);
  yield takeLatest(removeBoardMessage, removeBoardMessageFun);
  
  yield takeLatest(getTimeTables, getTimeTablesFun);
  yield takeLatest(getOneTimeTable, getOneTimeTableFun);
  yield takeLatest(addTimeTable, addTimeTableFun);
  yield takeLatest(updateTimeTable, updateTimeTableFun);
  yield takeLatest(removeTimeTable, removeTimeTableFun); 

    yield takeLatest(getStaff, getStaffFun);
  yield takeLatest(getOneStaff, getOneStaffFun);
  yield takeLatest(addStaff, addStaffFun);
  yield takeLatest(updateStaff, updateStaffFun);
  yield takeLatest(removeStaff, removeStaffFun);

  yield takeLatest(addStaffSalary, addStaffSalaryFun);
  yield takeLatest(getStaffSalaries, getStaffSalariesFun);
  yield takeLatest(getOneStaffSalary, getOneStaffSalaryFun);
  yield takeLatest(updateStaffSalary, updateStaffSalaryFun);
  yield takeLatest(removeStaffSalary, removeStaffSalaryFun);

 yield takeLatest(getAcademicCalendars, getAcademicCalendarsFun);
  yield takeLatest(getOneAcademicCalendar, getOneAcademicCalendarFun);
  yield takeLatest(addAcademicCalendar, addAcademicCalendarFun);
  yield takeLatest(updateAcademicCalendar, updateAcademicCalendarFun);
  yield takeLatest(removeAcademicCalendar, removeAcademicCalendarFun); 

  yield takeLatest(getAcademicSections, getAcademicSectionsFun);
  yield takeLatest(getOneAcademicSection, getOneAcademicSectionFun);
  yield takeLatest(addAcademicSection, addAcademicSectionFun);
  yield takeLatest(updateAcademicSection, updateAcademicSectionFun);
  yield takeLatest(removeAcademicSection, removeAcademicSectionFun); 

}