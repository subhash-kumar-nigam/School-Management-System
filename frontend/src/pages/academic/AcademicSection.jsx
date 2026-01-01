import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAcademicSections } from "../../slice/academicSectionSlice";
import Reveal from "../../components/Reveal";
import academicsection from "../../assets/images/acadmicSection.jpg";
import Curriculum from "./Curriculum";

const AcademicSection = () => {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector(
    (state) => state.academicSection
  );

  useEffect(() => {
    dispatch(fetchAcademicSections());
  }, [dispatch]);

  return (
    <>
      <div>
        <div className="bg-green-100 pb-2 pt-12">
          <Reveal>
            <h2
              className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold 
              bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
              mb-10 tracking-wide pt-20"
            >
              Academic Section
              <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
            </h2>
          </Reveal>
        </div>

        {/* ========= BANNER ========= */}
        <Reveal>
          <img
            src={academicsection}
            alt="School Banner"
            className="w-full h-[580px] object-cover"
          />
        </Reveal>
      </div>

      {/* ================= ACADEMIC INFO CARDS ================= */}
      <section className="bg-[#f8faff] py-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* TOP PARAGRAPH */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-8">
            <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans text-justify">
              The{" "}
              <span className="text-[#EF4444] font-semibold">
                Academic Section
              </span>{" "}
              of our school is dedicated to providing a structured and enriching
              learning environment for all students. We focus on{" "}
              <span className="text-[#EF4444] font-semibold">
                holistic education
              </span>{" "}
              that balances core subjects with creative and practical learning
              experiences. Our faculty ensures that every student develops{" "}
              <span className="text-[#EF4444] font-semibold">
                critical thinking
              </span>
              , analytical skills, and a passion for learning. Each program is
              designed to nurture{" "}
              <span className="text-[#EF4444] font-semibold">
                intellectual curiosity
              </span>{" "}
              while maintaining high standards of academic excellence. Students
              are encouraged to participate in{" "}
              <span className="text-[#EF4444] font-semibold">
                projects, competitions, and research activities
              </span>{" "}
              to broaden their knowledge and skills. Through consistent guidance
              and support, the Academic Section prepares students for{" "}
              <span className="text-[#EF4444] font-semibold">
                higher education and future success
              </span>
              .
            </p>
          </div>

          {/* GRID */}
          {loading ? (
            <p className="text-center text-blue-900">Loading...</p>
          ) : error ? (
            <p className="text-center text-red-500">{error}</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {list.map((item, index) => (
                <div
                  key={index}
                  className="relative bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition
                  before:absolute before:left-0 before:top-0 before:h-full before:w-1
                  before:bg-[#EF4444] before:rounded-l-xl"
                >
                  <h3 className="text-lg font-bold text-[#008300] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 text-justify">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      <Curriculum />
    </>
  );
};

export default AcademicSection;
