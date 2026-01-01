// Layout.js
import Button from 'components/Button';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { logout } from 'slice/userSlice';
import { useDispatch } from 'react-redux';
import { IoPersonCircleSharp } from "react-icons/io5";
import { MdContacts } from "react-icons/md";
import { GrGallery } from "react-icons/gr";
import { FaUsers, FaCalendarAlt, FaMoneyBillWave, FaBell, FaBook, FaBuilding, FaRegEdit,  FaUserGraduate,   FaTrophy,  FaUmbrellaBeach, FaTshirt, FaBus, FaBookOpen, FaUserTie } from "react-icons/fa";
import { FaNewspaper } from 'react-icons/fa';
import { MdDashboard } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
// import logo from '../asserts/img/logo.png'
// import Header from './Header';
// import Footer from './Footer';
// import { linklists, headersClasses } from './RouterList';
const currentUrl = window.location.pathname;
const lastSegment = currentUrl.substring(currentUrl.lastIndexOf('/') + 1);

const Layout = ({ children }) => {
    const [toggled, setToggle] = useState(false);
    const [openMenu, setOpenMenu] = useState(null);
    const dispatch = useDispatch();
    const nevigate = useNavigate();

    const toggleMenu = (menu) => {
        setOpenMenu(openMenu === menu ? null : menu);
    };

    const logoutHandler = async (e) => {
        e.preventDefault();
        try {
            dispatch(logout());
            nevigate('/signin');
        } catch (e) {
            console.log(e);
        }
    };

    return (
        <>
            <div id="wrapper">
                <ul className={toggled ? 'navbar-nav sidebar sidebar-dark toggled' : 'navbar-nav sidebar sidebar-dark accordion'} id="accordionSidebar">
                    <Link className="text-decoration-none justify-content-start" to="/dashboard">
                        <div className="text-center">
                            <img src="https://png.pngtree.com/png-clipart/20230105/original/pngtree-school-logo-design-png-image_8873860.png" alt='adminlogo' className='img-fluid adminlogo' />
                        </div>
                    </Link>
                    {/* <hr className="sidebar-divider my-0" /> */}
                    <li className="nav-item text-dark">
                        <Link className="nav-link" to="/dashboard">
                            <MdDashboard className='mr-1' />
                            <span>Dashboard</span>
                        </Link>
                    </li>


                    {/* resume */}
                    <li className={`nav-item text-dark ${lastSegment === 'admission' ? 'active' : ''}`}>
                        <Link
                            className="nav-link text-dark collapsed"
                            href="#"
                            data-toggle="collapse"
                            aria-expanded={openMenu === 'admission'}
                            onClick={() => toggleMenu('admission')}
                        >
                            <FaCalendarAlt className='mr-1' />
                            <span>Online Admission </span>
                        </Link>
                        <div
                            id="admission"
                            className={`collapse ${openMenu === 'admission' ? 'show' : ''}`}
                            aria-labelledby="headingTwo"
                        >
                            <div className="bg-white py-2 collapse-inner rounded">
                                <Link className="collapse-item" to="/admission">Admission List</Link>
                            </div>
                        </div>
                    </li>

                    {/* Contact Us */}
                    <li className={`nav-item ${lastSegment === 'contactus' ? 'active' : ''}`}>
                        <Link
                            className="nav-link collapsed"
                            href="#"
                            data-toggle="collapse"
                            aria-expanded={openMenu === 'contactus'}
                            onClick={() => toggleMenu('contactus')}
                        >
                            <MdContacts className='mr-1' />
                            <span>Enquiry</span>
                        </Link>
                        <div
                            id="contactus"
                            className={`collapse ${openMenu === 'contactus' ? 'show' : ''}`}
                            aria-labelledby="headingTwo"
                        >
                            <div className="bg-white py-2 collapse-inner rounded">
                                <Link className="collapse-item text-dark" to="/contactus">Enquiry List</Link>
                            </div>
                        </div>
                    </li>

                    {/* schoolnotification */}
                    <li className={`nav-item text-dark ${lastSegment === 'schoolnotification' ? 'active' : ''}`}>
                        <Link
                            className="nav-link text-dark collapsed"
                            href="#"
                            data-toggle="collapse"
                            aria-expanded={openMenu === 'schoolnotification'}
                            onClick={() => toggleMenu('schoolnotification')}
                        >
                            <FaBell className='mr-1' /> {/* Notification icon */}
                            <span>School Notifications</span>
                        </Link>
                        <div
                            id="schoolnotification"
                            className={`collapse ${openMenu === 'schoolnotification' ? 'show' : ''}`}
                            aria-labelledby="headingSchoolNotifications"
                        >
                            <div className="bg-white py-2 collapse-inner rounded">
                                <Link className="collapse-item" to="/schoolnotifications/add">Add Notification</Link>
                                <Link className="collapse-item" to="/schoolnotifications/list">Notifications List</Link>
                            </div>
                        </div>
                    </li>

                    {/* examupdated  */}
                    <li className={`nav-item text-dark ${lastSegment === 'examupdate' ? 'active' : ''}`}>
                        <Link
                            className="nav-link text-dark collapsed"
                            href="#"
                            data-toggle="collapse"
                            aria-expanded={openMenu === 'examupdate'}
                            onClick={() => toggleMenu('examupdate')}
                        >
                            <FaRegEdit className='mr-1' /> {/* Exam icon, choose any appropriate icon */}
                            <span>Exam Updates</span>
                        </Link>
                        <div
                            id="examupdate"
                            className={`collapse ${openMenu === 'examupdate' ? 'show' : ''}`}
                            aria-labelledby="headingExamUpdates"
                        >
                            <div className="bg-white py-2 collapse-inner rounded">
                                <Link className="collapse-item" to="/examupdates/add">Add Exam Update</Link>
                                <Link className="collapse-item" to="/examupdates/list">Exam Updates List</Link>
                            </div>
                        </div>
                    </li>

                    {/* holiday  */}
                    <li className={`nav-item text-dark ${lastSegment === 'holidays' ? 'active' : ''}`}>
                        <Link
                            className="nav-link text-dark collapsed"
                            href="#"
                            data-toggle="collapse"
                            aria-expanded={openMenu === 'holidays'}
                            onClick={() => toggleMenu('holidays')}
                        >
                            <FaUmbrellaBeach className='mr-1' />  {/* Holiday/Beach icon */}
                            <span>Holidays</span>
                        </Link>
                        <div
                            id="holidays"
                            className={`collapse ${openMenu === 'holidays' ? 'show' : ''}`}
                            aria-labelledby="headingHolidays"
                        >
                            <div className="bg-white py-2 collapse-inner rounded">
                                <Link className="collapse-item" to="/holidays/add">Add Holiday</Link>
                                <Link className="collapse-item" to="/holidays/list">Holidays List</Link>
                            </div>
                        </div>
                    </li>

                    {/* timetable  */}
                    {/* TimeTable */}
<li
  className={`nav-item text-dark ${
    lastSegment === "timetable" ? "active" : ""
  }`}
>
  <Link
    className="nav-link text-dark collapsed"
    href="#"
    data-toggle="collapse"
    aria-expanded={openMenu === "timetable"}
    onClick={() => toggleMenu("timetable")}
  >
    <FaCalendarAlt className="mr-1" /> {/* TimeTable icon */}
    <span>Time Table</span>
  </Link>

  <div
    id="timetable"
    className={`collapse ${openMenu === "timetable" ? "show" : ""}`}
    aria-labelledby="headingTimeTable"
  >
    <div className="bg-white py-2 collapse-inner rounded">
      <Link className="collapse-item" to="/timetable/add">
        Add TimeTable
      </Link>
      <Link className="collapse-item" to="/timetable/list">
        TimeTable List
      </Link>
    </div>
  </div>
</li>



                    {/* Management list */}
                    <li className={`nav-item text-dark ${lastSegment === 'management' ? 'active' : ''}`}>
                        <Link
                            className="nav-link text-dark collapsed"
                            href="#"
                            data-toggle="collapse"
                            aria-expanded={openMenu === 'management'}
                            onClick={() => toggleMenu('management')}
                        >
                            <FaUsers className="mr-1" /> {/* Optional icon */}
                            <span> Faculty & Management</span>
                        </Link>
                        <div
                            id="management"
                            className={`collapse ${openMenu === 'management' ? 'show' : ''}`}
                            aria-labelledby="headingManagement"
                        >
                            <div className="bg-white py-2 collapse-inner rounded">
                                <Link className="collapse-item" to="/managements/add">Add Management</Link>
                                <Link className="collapse-item" to="/managements">Management List</Link>
                            </div>
                        </div>
                    </li>

                  
                   


                    {/* transport  */}
                    <li className={`nav-item text-dark ${lastSegment === 'bus' ? 'active' : ''}`}>
                        <Link
                            className="nav-link text-dark collapsed"
                            href="#"
                            data-toggle="collapse"
                            aria-expanded={openMenu === 'bus'}
                            onClick={() => toggleMenu('bus')}
                        >
                            <FaBus className='mr-1' />  {/* Bus icon */}
                            <span>Transport</span>
                        </Link>
                        <div
                            id="bus"
                            className={`collapse ${openMenu === 'bus' ? 'show' : ''}`}
                            aria-labelledby="headingBus"
                        >
                            <div className="bg-white py-2 collapse-inner rounded">
                                <Link className="collapse-item" to="/buses/add">Add Bus</Link>
                                <Link className="collapse-item" to="/buses/list">Bus List</Link>
                            </div>
                        </div>
                    </li>

                    {/* Our GAllery */}
                    <li className={`nav-item text-dark ${lastSegment === 'gallery' ? 'active' : ''}`}>
                        <Link
                            className="nav-link text-dark collapsed"
                            href="#"
                            data-toggle="collapse"
                            aria-expanded={openMenu === 'gallery'}
                            onClick={() => toggleMenu('gallery')}
                        >
                            <GrGallery className='mr-1' />
                            <span>Our Gallery</span>
                        </Link>
                        <div
                            id="ourteam"
                            className={`collapse ${openMenu === 'gallery' ? 'show' : ''}`}
                            aria-labelledby="headingTwo"
                        >
                            <div className="bg-white py-2 collapse-inner rounded">
                                <Link className="collapse-item" to="/gallery/add">Add Our Gallery</Link>
                                <Link className="collapse-item" to="/gallery">Our Gallery List</Link>
                            </div>
                        </div>
                    </li>

                    {/* Infrastructure */}
                    <li
                        className={`nav-item text-dark ${lastSegment === 'infrastructure' ? 'active' : ''
                            }`}
                    >
                        <Link
                            className="nav-link text-dark collapsed"
                            href="#"
                            data-toggle="collapse"
                            aria-expanded={openMenu === 'infrastructure'}
                            onClick={() => toggleMenu('infrastructure')}
                        >
                            <FaBuilding className="mr-1" /> {/* आप कोई भी suitable icon चुन सकते हैं */}
                            <span>Infrastructure</span>
                        </Link>

                        <div
                            id="infrastructure"
                            className={`collapse ${openMenu === 'infrastructure' ? 'show' : ''}`}
                            aria-labelledby="headingInfrastructure"
                        >
                            <div className="bg-white py-2 collapse-inner rounded">
                                <Link className="collapse-item" to="/infrastructure/add">
                                    Add Infrastructure
                                </Link>
                                <Link className="collapse-item" to="/infrastructure">
                                    Infrastructure List
                                </Link>
                            </div>
                        </div>
                    </li> 

                    {/* syllabus  */}
                    <li className={`nav-item text-dark ${lastSegment === 'syllabus' ? 'active' : ''}`}>
                        <Link
                            className="nav-link text-dark collapsed"
                            href="#"
                            data-toggle="collapse"
                            aria-expanded={openMenu === 'syllabus'}
                            onClick={() => toggleMenu('syllabus')}
                        >
                            <FaBook className='mr-1' /> {/* Choose any icon */}
                            <span>Syllabus</span>
                        </Link>
                        <div
                            id="syllabus"
                            className={`collapse ${openMenu === 'syllabus' ? 'show' : ''}`}
                            aria-labelledby="headingSyllabus"
                        >
                            <div className="bg-white py-2 collapse-inner rounded">
                                <Link className="collapse-item" to="/syllabus/add">Add Syllabus</Link>
                                <Link className="collapse-item" to="/syllabus/list">Syllabus List</Link>
                            </div>
                        </div>
                    </li> 

                    {/* Board Message */}
<li className={`nav-item text-dark ${lastSegment === 'boardmessages' ? 'active' : ''}`}>
  <Link
    className="nav-link text-dark collapsed"
    href="#"
    data-toggle="collapse"
    aria-expanded={openMenu === 'boardmessages'}
    onClick={() => toggleMenu('boardmessages')}
  >
    <FaBell className="mr-1" /> {/* Board Message / Notice icon */}
    <span>Board Messages</span>
  </Link>

  <div
    id="boardmessages"
    className={`collapse ${openMenu === 'boardmessages' ? 'show' : ''}`}
    aria-labelledby="headingBoardMessages"
  >
    <div className="bg-white py-2 collapse-inner rounded">
      <Link className="collapse-item" to="/board-message/add">
        Add Board Message
      </Link>
      <Link className="collapse-item" to="/board-message/list">
        Board Messages List
      </Link>
    </div>
  </div>
</li>
 

 {/* Academic Calendar */}
<li
  className={`nav-item text-dark ${
    lastSegment === "academic-calendar" ? "active" : ""
  }`}
>
  <Link
    className="nav-link text-dark collapsed"
    href="#"
    data-toggle="collapse"
    aria-expanded={openMenu === "academic-calendar"}
    onClick={() => toggleMenu("academic-calendar")}
  >
    <FaCalendarAlt className="mr-1" /> {/* Academic Calendar icon */}
    <span>Academic Calendar</span>
  </Link>

  <div
    id="academic-calendar"
    className={`collapse ${
      openMenu === "academic-calendar" ? "show" : ""
    }`}
    aria-labelledby="headingAcademicCalendar"
  >
    <div className="bg-white py-2 collapse-inner rounded">
      <Link className="collapse-item" to="/academic-calendar/add">
        Add Academic Calendar
      </Link>
      <Link className="collapse-item" to="/academic-calendar/list">
        Academic Calendar List
      </Link>
    </div>
  </div>
</li> 

{/* Academic Section */}
<li
  className={`nav-item text-dark ${
    lastSegment === "academic-section" ? "active" : ""
  }`}
>
  <Link
    className="nav-link text-dark collapsed"
    href="#"
    data-toggle="collapse"
    aria-expanded={openMenu === "academic-section"}
    onClick={() => toggleMenu("academic-section")}
  >
    <FaBookOpen className="mr-1" /> {/* Academic Section icon */}
    <span>Academic Section</span>
  </Link>

  <div
    id="academic-section"
    className={`collapse ${
      openMenu === "academic-section" ? "show" : ""
    }`}
    aria-labelledby="headingAcademicSection"
  >
    <div className="bg-white py-2 collapse-inner rounded">
      <Link className="collapse-item" to="/academic-section/add">
        Add Academic Section
      </Link>
      <Link className="collapse-item" to="/academic-section/list">
        Academic Section List
      </Link>
    </div>
  </div>
</li>



                    {/* news  */}
                    <li className={`nav-item text-dark ${lastSegment === 'news' ? 'active' : ''}`}>
                        <Link
                            className="nav-link text-dark collapsed"
                            href="#"
                            data-toggle="collapse"
                            aria-expanded={openMenu === 'news'}
                            onClick={() => toggleMenu('news')}
                        >
                            <FaNewspaper className="mr-1" /> {/* You can use any suitable icon */}
                            <span>News</span>
                        </Link>
                        <div
                            id="news"
                            className={`collapse ${openMenu === 'news' ? 'show' : ''}`}
                            aria-labelledby="headingNews"
                        >
                            <div className="bg-white py-2 collapse-inner rounded">
                                <Link className="collapse-item" to="/news/add">Add News</Link>
                                <Link className="collapse-item" to="/news">News List</Link>
                            </div>
                        </div>
                    </li>

                    {/* events list  */}
                    <li className={`nav-item text-dark ${lastSegment === 'event' ? 'active' : ''}`}>
                        <Link
                            className="nav-link text-dark collapsed"
                            href="#"
                            data-toggle="collapse"
                            aria-expanded={openMenu === 'event'}
                            onClick={() => toggleMenu('event')}
                        >
                            <FaCalendarAlt className='mr-1' />
                            <span>Event</span>
                        </Link>
                        <div
                            id="event"
                            className={`collapse ${openMenu === 'event' ? 'show' : ''}`}
                            aria-labelledby="headingTwo"
                        >
                            <div className="bg-white py-2 collapse-inner rounded">
                                <Link className="collapse-item" to="/events/add">Add Event</Link>
                                <Link className="collapse-item" to="/events">Event List</Link>
                            </div>
                        </div>
                    </li>


                   
                    {/* top student  */}
                    <li
                        className={`nav-item text-dark ${lastSegment === 'topstudent' ? 'active' : ''
                            }`}
                    >
                        <Link
                            className="nav-link text-dark collapsed"
                            href="#"
                            data-toggle="collapse"
                            aria-expanded={openMenu === 'topstudent'}
                            onClick={() => toggleMenu('topstudent')}
                        >
                            <FaUserGraduate className="mr-1" /> {/* आप कोई भी सही आइकन चुन सकते हैं */}
                            <span>Top Students</span>
                        </Link>

                        <div
                            id="topstudent"
                            className={`collapse ${openMenu === 'topstudent' ? 'show' : ''}`}
                            aria-labelledby="headingTopStudent"
                        >
                            <div className="bg-white py-2 collapse-inner rounded">
                                <Link className="collapse-item" to="/topstudent/add">
                                    Add Top Student
                                </Link>
                                <Link className="collapse-item" to="/topstudent">
                                    Top Student List
                                </Link>
                            </div>
                        </div>
                    </li>

                    {/* Awards  */}
                    <li className={`nav-item text-dark ${lastSegment === 'awards' ? 'active' : ''}`}>
                        <Link
                            className="nav-link text-dark collapsed"
                            href="#"
                            data-toggle="collapse"
                            aria-expanded={openMenu === 'awards'}
                            onClick={() => toggleMenu('awards')}
                        >
                            <FaTrophy className='mr-1' />  {/* Trophy icon */}
                            <span>Awards</span>
                        </Link>
                        <div
                            id="awards"
                            className={`collapse ${openMenu === 'awards' ? 'show' : ''}`}
                            aria-labelledby="headingAwards"
                        >
                            <div className="bg-white py-2 collapse-inner rounded">
                                <Link className="collapse-item" to="/awards/add">Add Award</Link>
                                <Link className="collapse-item" to="/awards/list">Awards List</Link>
                            </div>
                        </div>
                    </li>

                    {/* Uniforms  */}
                    <li className={`nav-item text-dark ${lastSegment === 'uniforms' ? 'active' : ''}`}>
                        <Link
                            className="nav-link text-dark collapsed"
                            href="#"
                            data-toggle="collapse"
                            aria-expanded={openMenu === 'uniforms'}
                            onClick={() => toggleMenu('uniforms')}
                        >
                            <FaTshirt className='mr-1' />  {/* T-shirt icon for Uniforms */}
                            <span>Uniforms</span>
                        </Link>
                        <div
                            id="uniforms"
                            className={`collapse ${openMenu === 'uniforms' ? 'show' : ''}`}
                            aria-labelledby="headingUniforms"
                        >
                            <div className="bg-white py-2 collapse-inner rounded">
                                <Link className="collapse-item" to="/uniforms/add">Add Uniform</Link>
                                <Link className="collapse-item" to="/uniforms/list">Uniforms List</Link>
                            </div>
                        </div>
                    </li>

                 

                {/* totalStudent  */}
            

                    <li className={`nav-item text-dark ${lastSegment === 'feestucture' ? 'active' : ''}`}>
                        <Link
                            className="nav-link text-dark collapsed"
                            href="#"
                            data-toggle="collapse"
                            aria-expanded={openMenu === 'feestucture'}
                            onClick={() => toggleMenu('feestucture')}
                        >
                            <FaMoneyBillWave className='mr-1' /> {/* Fee icon */}
                            <span>Fee Structure</span>
                        </Link>
                        <div
                            id="feestucture"
                            className={`collapse ${openMenu === 'feestucture' ? 'show' : ''}`}
                            aria-labelledby="headingFeeStructure"
                        >
                            <div className="bg-white py-2 collapse-inner rounded">
                                <Link className="collapse-item" to="/feestucture/add">Add Fee Structure</Link>
                                <Link className="collapse-item" to="/feestucture/list">Fee Structure List</Link>
                            </div>
                        </div>
                    </li>



                    {/* fees management */}
                   <li
  className={`nav-item text-dark ${
    lastSegment === "feesmanagement" ? "active" : ""
  }`}
>
  <Link
    className="nav-link text-dark collapsed"
    href="#"
    data-toggle="collapse"
    aria-expanded={openMenu === "feesmanagement"}
    onClick={() => toggleMenu("feesmanagement")}
  >
    <FaMoneyBillWave className="mr-1" /> {/* Fee icon */}
    <span>Fee Management</span>
  </Link>

  <div
    id="feesmanagement"
    className={`collapse ${
      openMenu === "feesmanagement" ? "show" : ""
    }`}
    aria-labelledby="headingFeeManagement"
  >
    <div className="bg-white py-2 collapse-inner rounded">
      <Link className="collapse-item" to="/feesmanagement/add">
        Add Fee
      </Link>
      <Link className="collapse-item" to="/feesmanagement/list">
        Fee List
      </Link>
    </div>
  </div>
</li>


{/* Staff Management */}
<li className={`nav-item text-dark ${lastSegment === 'staffs' ? 'active' : ''}`}>
  <Link
    className="nav-link text-dark collapsed"
    href="#"
    data-toggle="collapse"
    aria-expanded={openMenu === 'staffs'}
    onClick={() => toggleMenu('staffs')}
  >
    <FaUserTie className="mr-1" /> {/* Staff icon */}
    <span> Staff Management</span>
  </Link>

  <div
    id="staffs"
    className={`collapse ${openMenu === 'staffs' ? 'show' : ''}`}
    aria-labelledby="headingStaff"
  >
    <div className="bg-white py-2 collapse-inner rounded">
      <Link className="collapse-item" to="/staffs/add">
        Add Staff
      </Link>
      <Link className="collapse-item" to="/staffs">
        Staff List
      </Link>
    </div>
  </div>
</li>





{/* Students */}
<li className={`nav-item text-dark ${lastSegment === 'students' ? 'active' : ''}`}>
  <Link
    className="nav-link text-dark collapsed"
    href="#"
    data-toggle="collapse"
    aria-expanded={openMenu === 'students'}
    onClick={() => toggleMenu('students')}
  >
    <FaUserGraduate className="mr-1" /> {/* Students icon */}
    <span>Student Details</span>
  </Link>

  <div
    id="students"
    className={`collapse ${openMenu === 'students' ? 'show' : ''}`}
    aria-labelledby="headingStudents"
  >
    <div className="bg-white py-2 collapse-inner rounded">
      <Link className="collapse-item" to="/students/add">
        Add Student
      </Link>
      <Link className="collapse-item" to="/students/list">
        Student List
      </Link>
    </div>
  </div>
</li>

{/* Staff Salary */}
<li
  className={`nav-item text-dark ${
    lastSegment === "staff-salary" ? "active" : ""
  }`}
>
  <Link
    className="nav-link text-dark collapsed"
    href="#"
    data-toggle="collapse"
    aria-expanded={openMenu === "staff-salary"}
    onClick={() => toggleMenu("staff-salary")}
  >
    <FaMoneyBillWave className="mr-1" /> {/* Salary icon */}
    <span>Staff Salary</span>
  </Link>

  <div
    id="staff-salary"
    className={`collapse ${
      openMenu === "staff-salary" ? "show" : ""
    }`}
    aria-labelledby="headingStaffSalary"
  >
    <div className="bg-white py-2 collapse-inner rounded">
      <Link className="collapse-item" to="/staff-salary/add">
        Add Salary
      </Link>
      <Link className="collapse-item" to="/staff-salary/list">
        Salary List
      </Link>
    </div>
  </div>
</li>





                    <div className="text-center text-dark d-none d-md-inline mt-5">
                        <button className="rounded-circle border-0 text-dark" id="sidebarToggle" onClick={() => setToggle(!toggled)}></button>
                    </div>
                </ul>

                <div id="content-wrapper" className="d-flex flex-column">
                    <div id="content">
                        <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow">
                            <button id="sidebarToggleTop" onClick={() => setToggle(!toggled)} className="btn btn-link d-md-none rounded-circle mr-3">
                                <i className="fa fa-bars"></i>
                            </button>
                            <ul className="navbar-nav ml-auto">
                                {/* <div className="topbar-divider d-none d-sm-block"></div> */}
                                <li className="nav-item dropdown no-arrow">
                                    <Link className="nav-link dropdown-toggle" href="#" id="userDropdown" role="button"
                                        data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                        <span className="mr-2 d-none d-lg-inline admintext small">Admin</span>
                                        <IoPersonCircleSharp size={20} style={{ color: "#073980" }} />
                                    </Link>
                                    <div className="dropdown-menu dropdown-menu-right shadow animated--grow-in"
                                        aria-labelledby="userDropdown">
                                        <div className="dropdown-divider"></div>
                                        <Button className="dropdown-item" text='Logout' onclickfun={logoutHandler} />
                                        <i className="fas fa-sign-out-alt fa-sm fa-fw mr-2 text-gray-400"></i>
                                    </div>
                                </li>
                            </ul>
                        </nav>
                        {children}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Layout;
