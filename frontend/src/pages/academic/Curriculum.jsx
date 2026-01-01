import React from "react";
import Reveal from "../../components/Reveal";

// Sample curriculum data
const curriculumData = [
  {
    title: "Pre-Primary",
    description:
      "Our pre-primary curriculum fosters holistic development through play, creative activities, and foundational academics.",
    image: "/Images/curriculum1.webp",
  },
  {
    title: "Primary",
    description:
      "At the primary level, we nurture curiosity and conceptual understanding through engaging activities.",
    image: "/Images/curriculum2.webp",
  },
  {
    title: "Middle School",
    description:
      "Middle school focuses on analytical thinking, subject depth and independent learning while developing leadership and teamwork skills.",
    image: "/Images/curriculum3.webp",
  },
  {
    title: "Secondary",
    description:
      "The secondary curriculum prepares students for board exams and future academic pathways with strong conceptual clarity.",
    image: "/Images/curriculum4.webp",
  },
];

const Curriculum = () => {
  return (
    <div className="bg-white">
      {/* ===== HEADING ===== */}
      <Reveal>
      
          <h2
            className="text-center text-2xl md:text-2xl lg:text-3xl font-extrabold 
            bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
            mb-2 tracking-wide"
          >
            Highlight Curriculum
            <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
          </h2>
       
      </Reveal>

      {/* ===== CURRICULUM CARDS ===== */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {curriculumData.map((item, index) => (
              <div
                key={index}
                className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-32 h-32 object-cover rounded-full border-4 border-[#EF4444] mb-4"
                />
                <h3 className="text-xl font-semibold text-[#1a237e] mb-2">{item.title}</h3>
                <p className="text-gray-700 text-sm text-justify">{item.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default Curriculum;
