import { motion } from "framer-motion";
import Reveal from "../../components/Reveal";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SchoolAttraction = () => {
  const features = [
    "A positive campus climate",
    "Professional development",
    "Self Defence Activity",
    "Sports Education",
    "End-of-year assessments",
    "Social Performance",
    "Classroom discussions",
    "Communication Skills",
  ];

  // Pagination ke liye state
  const [page, setPage] = useState(0);
  const itemsPerPage = 4; // ek screen pe kitne dikhne chahiye

  const totalPages = Math.ceil(features.length / itemsPerPage);

  const handlePrev = () => {
    setPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
  };

  const handleNext = () => {
    setPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
  };

  const visibleFeatures = features.slice(
    page * itemsPerPage,
    page * itemsPerPage + itemsPerPage
  );

  return (
    <section className="py-16 px-4 bg-white text-center">
      <div className="max-w-6xl mx-auto relative">
        {/* Heading */}
        <Reveal>
          <h2 className="text-center text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text mb-10 tracking-wide">
            Why Choose Our School?
            <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
          </h2>
        </Reveal>
        <Reveal>
          <p className="text-justify mt-4 text-gray-700 max-w-3xl mx-auto text-base md:text-lg">
            Welcome to{" "}
            <strong className="text-[#EF4444]"> Public School Jabalpur</strong>
            . Our school's purpose is to educate the youth of the world to take
            their productive place as leaders in the global community by
            offering our learners a comprehensive education from classes Nursery
            to XII.
          </p>
        </Reveal>

        {/* Grid Items */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {visibleFeatures.map((feature, index) => (
            <Reveal key={index}>
              <motion.div
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: {
                    opacity: 1,
                    scale: 1,
                    transition: { duration: 0.5 },
                  },
                }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="border border-green-100 p-6 rounded-md shadow-md bg-blue-50 hover:bg-blue-100 transition text-black font-medium"
              >
                {feature}
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-[#EF4444] text-white p-2 rounded-full shadow-md "
        >
          <ChevronLeft size={24} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-[#EF4444] text-white p-2 rounded-full shadow-md "
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
};

export default SchoolAttraction;
