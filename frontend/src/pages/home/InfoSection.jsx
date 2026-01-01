// PodarInfoSection.jsx
import React from "react";
import {
  FaUserPlus,
  FaRupeeSign,
  FaUsers,
  FaRegClipboard,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal";

const InfoSection = () => {
  const items = [
    {
      icon: <FaUserPlus className="text-[#008300] text-4xl" />,
      label: "Admission Process",
      link: "/admission",
    },
    {
      icon: <FaRupeeSign className="text-[#008300] text-4xl" />,
      label: "Fee Structure",
      link: "/fees",
    },
    {
      icon: <FaUsers className="text-[#008300] text-4xl" />,
      label: "Online Admission",
      link: "/online",
    },
    {
      icon: <FaRegClipboard className="text-[#008300] text-4xl" />,
      label: "Enquiry Form",
      link: "/contact",
    },
  ];

  return (
    <div className="bg-green-100 py-12 rounded-xl shadow-sm">
      <Reveal>
        {" "}
        <h2 className="text-center text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text mb-10 tracking-wide">
          Information of our School
          <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
        </h2>
      </Reveal>
    
      
      <div className="flex flex-wrap justify-center gap-6">
        {items.map((item, index) => (
          <Reveal>
            {" "}
            <Link
              key={index}
              to={item.link}
              className="w-64 p-6 bg-white rounded-xl shadow-md flex flex-col items-center hover:shadow-lg transition-shadow duration-300"
            >
              {item.icon}
              <p className="mt-4 text-lg text-gray-700 text-center">
                {item.label}
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
};

export default InfoSection;
