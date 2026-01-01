import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/images/logo33.png";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRef = useRef();

  const dropdownItems = {
    About: [
      { label: "About-Us", path: "/about" },
      { label: "Faculty & Management Team", path: "/management" },
      { label: "Message from Board", path: "/chairmanMessage" },
      // { label: "The Right Approach", path: "/theRightApproach" },


    ],
    Admission: [
      { label: "Admission Process", path: "/admission" },
      { label: "Online Admission", path: "/online" },
      { label: "Fees Structure", path: "/fees" },
      { label: "Fees Management", path: "/feemanagement" },
    ],
    "Media & News": [

      { label: "Achievements and Awards", path: "/awards" },
      { label: "Events & Activity", path: "/events" },
      { label: "Gallery", path: "/gallery" },
      { label: "Blogs & News", path: "/news" },
      // { label: "Blogs", path: "/blogs" },
    ],
    Academics: [
     
      { label: "Syllabus", path: "/syllabus" },
      { label: "Academic Section", path: "/AcademicsSection" },
      { label: "Academic Calendar", path: "/Academicscalendar" },
     
    ],
    "Facilities": [
      { label: "Infrastructure", path: "/infrastucture" },
      { label: "Transport Policy", path: "/transport" },
      { label: "Student Uniform", path: "/uniform" },
      { label: "School Library", path: "/library" },
      { label: "Hostel Facilities", path: "/hostel" },
    ],
     Notification: [
      { label: "Holidays and Vacations", path: "/holiday" },
      { label: "Examination Updates", path: "/examinationUpdates" },
      { label: "School Notification ", path: "/notification" },
    ],
  };

  const handleDropdownToggle = (menu) => {
    setOpenDropdown((prev) => (prev === menu ? null : menu));
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-[#008300] fixed w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center" onClick={() => setMenuOpen(false)}>
          <img src={Logo} alt="Vidyalaya Logo" className="h-14 w-auto object-contain" />
        </Link>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-[#EF4444]">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium text-base text-white" ref={dropdownRef}>
          <li>
            <Link to="/" className="hover:text-[#EF4444]">
              Home
            </Link>
          </li>

          {Object.keys(dropdownItems).map((item) => (
            <li key={item} className="relative">
              <button
                onClick={() => handleDropdownToggle(item)}
                className="hover:text-[#EF4444] focus:outline-none flex items-center space-x-1"
              >
                <span>{item}</span>
                <svg
                  className={`w-3 h-3 transition-transform duration-200 ${openDropdown === item ? "rotate-180" : "rotate-0"}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openDropdown === item && (
                <ul className="absolute top-full left-0 bg-black rounded-lg shadow-lg py-2 px-4 space-y-1 min-w-[220px] z-50 transition duration-200">
                  {dropdownItems[item].map((subItem, index) => (
                    <li key={index}>
                      <Link
                        to={subItem.path}
                        className="block text-sm py-1 hover:text-[#EF4444]"
                        onClick={() => setOpenDropdown(null)}
                      >
                        {subItem.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}

        
        </ul>

        {/* Desktop Button */}
        <div className="hidden md:flex space-x-3">
          <Link
            to="/contact"
            className="bg-[#EF4444] text-white px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition"
          >
            Enquire Now
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-5 max-h-[80vh] overflow-y-auto">
          <ul className="flex flex-col space-y-3 font-medium text-lg text-gray-700">
            <li>
              <Link to="/" onClick={() => setMenuOpen(false)} className="hover:text-[#EF4444]">
                Home
              </Link>
            </li>

            {Object.keys(dropdownItems).map((title) => (
              <li key={title}>
                <details className="group">
                  <summary className="cursor-pointer hover:text-[#EF4444] flex justify-between items-center">
                    {title}
                    <span className="ml-2">&#9660;</span>
                  </summary>
                  <ul className="pl-4 mt-2 space-y-1 text-sm">
                    {dropdownItems[title].map((subItem, index) => (
                      <li key={index}>
                        <Link
                          to={subItem.path}
                          onClick={() => setMenuOpen(false)}
                          className="block hover:text-[#EF4444]"
                        >
                          {subItem.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ))}

          

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="bg-[#EF4444] w-full text-white py-3 rounded-full text-sm font-semibold text-center mt-4"
            >
              Enquire Now
            </Link>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Header;
