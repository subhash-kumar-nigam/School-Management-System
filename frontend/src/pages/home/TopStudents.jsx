// src/pages/topstudents/TopStudents.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTopStudents } from "../../slice/topstudentSlice";
import Reveal from "../../components/Reveal";

const TopStudents = () => {
  const dispatch = useDispatch();

  const { topstudents, loading, error } = useSelector(
    (state) => state.topstudents
  );

  useEffect(() => {
    dispatch(fetchTopStudents());
  }, [dispatch]);

  // Ensure array
  const list = Array.isArray(topstudents) ? topstudents : [];

  if (loading) return <p className="text-center py-4">Loading students…</p>;
  if (error)
    return <p className="text-center text-red-500">Error: {error}</p>;
  if (!loading && !list.length)
    return <p className="text-center text-red-500">No top students found!</p>;

  return (
    <section className="mb-16 px-4 md:px-16 mt-20">
      {/* Heading */}
      <Reveal>
        <h2
          className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold 
          bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
          mb-10 tracking-wide"
        >
          Top Students 
          <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
        </h2>
      </Reveal>

      {/* Horizontal Scroll Cards */}
      <div className="flex gap-8 overflow-x-auto pb-4 scroll-smooth no-scrollbar">
        {list.map((student, index) => (
          <Reveal key={student.id || index}>
            <div
              className="min-w-[260px] rounded-3xl overflow-hidden bg-white shadow-lg 
              hover:shadow-2xl hover:scale-105 transition-all duration-500 group 
              border border-red-200 flex flex-col items-center"
            >
              {/* Image */}
              <div className="w-full h-56 flex justify-center items-center overflow-hidden bg-gray-50">
                <img
                  src={`${process.env.REACT_APP_BACKEND_URL_REL}topstudents/${student.image}`}
                  alt={student.name}
                  className="max-h-full object-contain"
                />
              </div>

              {/* Content */}
              <div className="p-6 w-full text-center">
                <h3 className="text-xl font-bold text-[#008300] group-hover:text-red-600 transition">
                  {student.name}
                </h3>

                <p className="text-red-600 font-semibold mt-1">
                  Class: {student.studentClass}
                </p>

                <p className="text-gray-700 text-sm mt-1">
                  Percentage:{" "}
                  <span className="font-bold">{student.percentage}%</span>
                </p>

                <p className="text-gray-700 text-sm mt-1">
                  Section: {student.section}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default TopStudents;
