import React from 'react'
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from "./pages/Login";
import Home from "./pages/Home";
import PrivateRouter from './routers/PrivateRouter';
import OrderList from 'pages/OrderList';

// carreer 
import Career from 'pages/Career'

// contact 
 import Contactus from 'pages/Contactus';

// product 
import ProductList from 'pages/product/ProductList';
import AddProduct from 'pages/product/AddProduct';
import UpdateProduct from 'pages/product/UpdateProduct';

// gallery
import GalleryList from 'pages/gallery/List';
import GalleryAdd from 'pages/gallery/Add';
import GalleryUpdate from 'pages/gallery/Update';

// media
import MediaList from 'pages/media/List';
import MediaAdd from 'pages/media/Add';
import MediaUpdate from 'pages/media/Update';

//topstudent
import ListTopStudent from 'pages/topstudent/ListTopStudent';
import AddTopStudent from 'pages/topstudent/AddTopStudent';
import UpdateTopStudent from 'pages/topstudent/UpdateTopStudent';

// contact 
import Enquire from 'pages/Enquire';

// banner
import BannerList from 'pages/banner/List';
import AddBanner from 'pages/banner/Add';
import UpdateBanner from 'pages/banner/Update';

// Our Team
import AddOurteam from 'pages/ourteam/AddOurteam';
import ListOurteam from 'pages/ourteam/ListOurteam';
import UpdateOurteam from 'pages/ourteam/UpdateOurteam';

// teacher
import AddTeacher from 'pages/teacher/AddTeacher';
import ListTeacher from 'pages/teacher/ListTeacher';
import UpdateTeacher from 'pages/teacher/UpdateTeacher';

// customer 
import ListCustomer from 'pages/customer/ListCustomer';
import AddCustomer from 'pages/customer/AddCustomer';
import UpdateCustomer from 'pages/customer/UpdateCustomer';

//users
import UsersList from 'pages/users/UsersList';
import AddUser from 'pages/users/AddUser';
import UpdateUser from 'pages/users/UpdateUser';

// Bill list 
import BillList from 'components/billing/BillList';
import BillDetails from 'components/billing/BillDetails';
import CreateBill from 'components/billing/CreateBill';
import CorderList from 'pages/orderList/CorderList';
import Internship from 'pages/appointemnt/Internship';

// news 
import ListNews from 'pages/news/ListNews';
import AddNews from 'pages/news/AddNews';
import UpdateNews from 'pages/news/UpdateNews';

//events
import AddEvent from 'pages/events/AddEvent';
import ListEvent from 'pages/events/ListEvent';
import UpdateEvent from 'pages/events/UpdateEvent';

// Admission 
import Admission from 'pages/Admission';

// awards 
import ListAwards from 'pages/awards/ListAwards';
import AddAward from 'pages/awards/AddAward';
import UpdateAward from 'pages/awards/UpdateAward';

// holidays 
import ListHolidays from 'pages/holiday/ListHolidays';
import AddHoliday from 'pages/holiday/AddHoliday';
import UpdateHoliday from 'pages/holiday/UpdateHoliday';

// uniform 
import ListUniforms from 'pages/uniform/ListUniforms';
import AddUniform from 'pages/uniform/AddUniform';
import UpdateUniform from 'pages/uniform/UpdateUniform';

// transport 
import ListBuses from 'pages/transport/ListBuses';
import AddBus from 'pages/transport/AddBus';
import UpdateBus from 'pages/transport/UpdateBus';

// FAQs 
import ListFAQs from 'pages/faqs/ListFAQs';
import AddFaq from 'pages/faqs/AddFaq';
import UpdateFaq from 'pages/faqs/UpdateFaq';

// Highlight 
import ListHighlight from 'pages/highlight/ListHighlight';
import AddHighlight from 'pages/highlight/AddHighlight';
import UpdateHighlight from 'pages/highlight/UpdateHighlight';

// Infrastructure 
import ListInfrastructure from 'pages/Infrastructure/ListInfrastructure';
import AddInfrastructure from 'pages/Infrastructure/AddInfrastructure';
import UpdateInfrastructure from 'pages/Infrastructure/UpdateInfrastructure';

// management list 
import ListManagement from 'pages/management/ListManagement';
import AddManagement from 'pages/management/AddManagement';
import UpdateManagement from 'pages/management/UpdateManagement';

// examupdated 
import ListExamUpdates from 'pages/examupdate/ListExamUpdates';
import AddExamUpdate from 'pages/examupdate/AddExamUpdate';
import UpdateExamUpdate from 'pages/examupdate/UpdateExamUpdate';

// schoolnotification 
import AddSchoolNotification from 'pages/schoolnotification/AddSchoolNotification';
import ListSchoolNotifications from 'pages/schoolnotification/ListSchoolNotifications';
import UpdateSchoolNotification from 'pages/schoolnotification/UpdateSchoolNotification';

// Syllabus 
import AddSyllabus from 'pages/syllabus/AddSyllabus';
import ListSyllabus from 'pages/syllabus/ListSyllabus';
import UpdateSyllabus from 'pages/syllabus/UpdateSyllabus';

// feestucture 
import AddFeeStructure from 'pages/feestucture/AddFeeStructure';
import ListFeeStructure from 'pages/feestucture/ListFeeStructure';
import UpdateFeeStructure from 'pages/feestucture/UpdateFeeStructure';

// timetable 
import ListTimeTable from 'pages/timetable/ListTimeTable';
import AddTimeTable from 'pages/timetable/AddTimeTable';
import UpdateTimeTable from 'pages/timetable/UpdateTimeTable';

// boardmassage 
import AddBoardMessage from 'pages/boardmassage/AddBoardMessage';
import ListBoardMessage from 'pages/boardmassage/ListBoardMessage';
import UpdateBoardMessage from 'pages/boardmassage/UpdateBoardMessage';

// AcademicCalendar 
import ListAcademicCalendar from 'pages/acadmiccalender/ListAcademicCalendar';
import AddAcademicCalendar from 'pages/acadmiccalender/AddAcademicCalendar';
import UpdateAcademicCalendar from 'pages/acadmiccalender/UpdateAcademicCalendar';

// AcademicSection 
import AddAcademicSection from 'pages/acadmicsection/AddAcademicSection';
import ListAcademicSection from 'pages/acadmicsection/ListAcademicSection';
import UpdateAcademicSection from 'pages/acadmicsection/UpdateAcademicSection';

// student list 
import ListStudent from 'pages/student/ListStudent';
import AddStudent from 'pages/student/AddStudent';
import UpdateStudent from 'pages/student/UpdateStudent';

// FeeManagement 
import ListFeeManagement from 'pages/feesmanagement/ListFeeManagement';
import AddFeeManagement from 'pages/feesmanagement/AddFeeManagement';
import UpdateFeeManagement from 'pages/feesmanagement/UpdateFeeManagement';

// staff 
import ListStaff from 'pages/staff/ListStaff';
import AddStaff from 'pages/staff/AddStaff';
import UpdateStaff from 'pages/staff/UpdateStaff';
import ListStaffSalary from 'pages/salary/ListStaffSalary';
import AddStaffSalary from 'pages/salary/AddStaffSalary';
import UpdateStaffSalary from 'pages/salary/UpdateStaffSalary';





function App() {
  return (
    <Router>
      <>
        <Routes>
          <Route path="/signin" element={<Login />} />
          <Route path="/" element={<Login />} />
        </Routes>
      </>
      <Routes>
        <Route element={<PrivateRouter />}>
          <Route path="/dashboard" element={<Home />} />
          <Route path="/orderlist" element={<OrderList />} />
          <Route path="/contactus" element={<Contactus />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/internship_portal" element={<Internship />} />
          <Route path="/career" element={<Career />} />

          {/* products  */}
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/add" element={<AddProduct />} />
          <Route path="/products/update/:id" element={<UpdateProduct />} />

          {/* gallery */}
          <Route path="/gallery" element={<GalleryList />} />
          <Route path="/gallery/add" element={<GalleryAdd />} />
          <Route path="/gallery/update/:id" element={<GalleryUpdate />} />

          {/* media */}
          <Route path="/media" element={<MediaList />} />
          <Route path="/media/add" element={<MediaAdd />} />
          <Route path="/media/update/:id" element={<MediaUpdate />} />


          {/* Enquire */}
          <Route path='enquire' element={<Enquire />} />

          {/* banner */}
          <Route path="/banner" element={<BannerList />} />
          <Route path="/banner/add" element={<AddBanner />} />
          <Route path="/banner/update/:id" element={<UpdateBanner />} />

          {/* Our team */}
          <Route path="/ourteam" element={<ListOurteam />} />
          <Route path="/ourteam/add" element={<AddOurteam />} />
          <Route path="/ourteam/update/:id" element={<UpdateOurteam />} />

          {/* teacher  */}
          <Route path="/teacher/list" element={<ListTeacher />} />
          <Route path="/teacher/add" element={<AddTeacher />} />
          <Route path="/teacher/update/:id" element={<UpdateTeacher />} />

           {/* boardmassage  */}
           <Route path="/board-message/add" element={<AddBoardMessage />} />
           <Route path="/board-message/list" element={<ListBoardMessage />} />
           <Route path="/board-message/update/:id" element={<UpdateBoardMessage />} />
         
           {/* news  */}
          <Route path="/news" element={<ListNews />} />
          <Route path="/news/add" element={<AddNews />} />
          <Route path="/news/update/:id" element={<UpdateNews />} />

          {/* topstudent  */}
          <Route path="/topstudent" element={<ListTopStudent />} />
          <Route path="/topstudent/add" element={<AddTopStudent />} />
          <Route path="/topstudent/update/:id" element={<UpdateTopStudent />} />
           
           {/* infrastructure  */}
          <Route path="/infrastructure" element={<ListInfrastructure />} />
          <Route path="/infrastructure/add" element={<AddInfrastructure />} />
          <Route path="/infrastructure/update/:id" element={<UpdateInfrastructure />} />

           {/* user  */}
          <Route path="/users" element={<UsersList />} />
          <Route path="/users/add" element={<AddUser />} />
          <Route path="/users/update/:id" element={<UpdateUser />} />

          {/* billing */}
          <Route path="/billing" element={<CreateBill />} />
          <Route path="/billing-list" element={<BillList />} />
          <Route path="/billing/details/:id" element={<BillDetails />} />

          {/* Customer */}
          <Route path="/customer" element={<ListCustomer />} />
          <Route path="/customer/add" element={<AddCustomer />} />
          <Route path="/customer/update/:id" element={<UpdateCustomer />} />

          {/* events */}
          <Route path="/events" element={<ListEvent />} />
          <Route path="/events/add" element={<AddEvent />} />
          <Route path="/events/update/:id" element={<UpdateEvent />} />

          {/* staff  */}
          <Route path="/staffs" element={<ListStaff />} />
          <Route path="/staffs/add" element={<AddStaff />} />
          <Route path="/staffs/update/:id" element={<UpdateStaff/>} />

         
            {/* managements  */}
          <Route path="/managements" element={<ListManagement />} />
          <Route path="/managements/add" element={<AddManagement />} />
          <Route path="/management/update/:id" element={<UpdateManagement />} />
             
             {/* highlight  */}
          <Route path="/highlight" element={<ListHighlight />} />
          <Route path="/highlight/add" element={<AddHighlight />} />
          <Route path="/highlight/update/:id" element={<UpdateHighlight />} />

          {/* award  */}
          <Route path="/awards/list" element={<ListAwards />} />
          <Route path="/awards/add" element={<AddAward />} />
          <Route path="/awards/update/:id" element={<UpdateAward />} />

         {/* student */}
          <Route path="/students/list" element={<ListStudent />} />
           <Route path="/students/add" element={<AddStudent />} />
          <Route path="/students/update/:id" element={<UpdateStudent />} />
    
          {/* holiday  */}
          <Route path="/holidays/list" element={<ListHolidays />} />
          <Route path="/holidays/add" element={<AddHoliday />} />
          <Route path="/holidays/update/:id" element={<UpdateHoliday />} />

          {/* staff salary */}
         <Route path="/staff-salary/list" element={<ListStaffSalary />} />
         <Route path="/staff-salary/add" element={<AddStaffSalary />} />
         <Route path="/staff-salary/update/:id" element={<UpdateStaffSalary />} />


          {/* transport  */}
          <Route path="/buses/list" element={<ListBuses />} />
          <Route path="/buses/add" element={<AddBus />} />
          <Route path="/buses/update/:id" element={<UpdateBus />} />

          {/* examupdate  */}
          <Route path="/examupdates/list" element={<ListExamUpdates />} />
          <Route path="/examupdates/add" element={<AddExamUpdate />} />
          <Route path="/examupdates/update/:id" element={<UpdateExamUpdate />} />

          {/* acadmic calender  */}
          <Route path="/academic-calendar/list" element={<ListAcademicCalendar />} />
          <Route path="/academic-calendar/add" element={<AddAcademicCalendar />} />
          <Route path="/academic-calendar/update/:id" element={<UpdateAcademicCalendar />} />

          {/* FAQS  */}
          <Route path="/faqs/list" element={<ListFAQs />} />
          <Route path="/faqs/add" element={<AddFaq />} />
          <Route path="/faqs/update/:id" element={<UpdateFaq />} />
          
          {/* Syllabus  */}
          <Route path="/syllabus/add" element={<AddSyllabus />} />
          <Route path="/syllabus/list" element={<ListSyllabus />} />
          <Route path="/syllabus/update/:id" element={<UpdateSyllabus />} />
           
           {/* schoolnotifications  */}
          <Route path="/schoolnotifications/add" element={<AddSchoolNotification />} />
          <Route path="/schoolnotifications/list" element={<ListSchoolNotifications />} />
          <Route path="/schoolnotifications/update/:id" element={<UpdateSchoolNotification />} />

          {/* uniform  */}
          <Route path="/uniforms/list" element={<ListUniforms />} />
          <Route path="/uniforms/add" element={<AddUniform />} />
          <Route path="/uniforms/update/:id" element={<UpdateUniform />} />

          {/* Fees Management  */}
          <Route path="/feesmanagement/list" element={<ListFeeManagement />} />
          <Route path="/feesmanagement/add" element={<AddFeeManagement />} />
         <Route path="/feesmanagement/update/:id" element={<UpdateFeeManagement />} />

          {/* fee structure  */}
          <Route path="/feestucture/add" element={<AddFeeStructure />} />
          <Route path="/feestucture/list" element={<ListFeeStructure />} />
          <Route path="/feestucture/update/:id" element={<UpdateFeeStructure />} /> 
          
             {/* timetable */}
           <Route path="/timetable/list" element={<ListTimeTable />} />
           <Route path="/timetable/add" element={<AddTimeTable />} />
           <Route path="/timetable/update/:id" element={<UpdateTimeTable />} />
             
             {/* Academic Section */}
             <Route path="/academic-section/add" element={<AddAcademicSection/>} />
             <Route path="/academic-section/list" element={<ListAcademicSection />} />
             <Route path="/academic-section/update/:id" element={<UpdateAcademicSection />}/>

             {/* customer order list */}
              <Route path="/customerorder" element={<CorderList />} />


          <Route path="/*" element={<h1>No page avaliable</h1>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
