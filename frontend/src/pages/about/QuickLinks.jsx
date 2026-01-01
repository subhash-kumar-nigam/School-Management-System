import React from "react";
import { Link } from "react-router-dom";
import { FaSchool, FaBullhorn, FaGlobe } from "react-icons/fa";
import { FaPersonCircleCheck } from "react-icons/fa6";
import Reveal from "../../components/Reveal";

const links = [
  {
    icon: <FaSchool className="text-[#008300] text-3xl" />,
    label: "School Information",
    path: "/about",
  },
  {
    icon: <FaBullhorn className="text-[#008300] text-3xl" />,
    label: "News",
    path: "/news",
  },
  {
    icon: <FaPersonCircleCheck className="text-[#008300] text-3xl" />,
    label: "Faculty ",
    path: "/management",
  },
  {
    icon: <FaGlobe className="text-[#008300] text-3xl" />,
    label: "Events",
    path: "/events",
  },
];

const QuickLinks = () => {
  return (
    <div className="w-full bg-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          {" "}
          <h3
            className="text-center text-2xl md:text-3xl font-extrabold 
bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
mb-8 tracking-wide"
          >
            Quick Links
            <div className="mx-auto mt-2 w-20 h-1 bg-[#EF4444] rounded-full"></div>
          </h3>
        </Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 justify-items-center">
          {links.map((link, index) => (
            <Link
              to={link.path}
              key={index}
              className="flex flex-col items-center bg-white rounded-xl shadow-md p-6 w-full max-w-[180px] hover:shadow-lg hover:bg-purple-50 transition-all duration-300"
            >
              {link.icon}
              <p className="mt-3 text-sm text-gray-700 font-semibold text-center">
                {link.label}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickLinks;
