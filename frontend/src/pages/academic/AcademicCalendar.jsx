import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Reveal from "../../components/Reveal";
import academicsection from "../../assets/images/calender.jpg";
import { fetchAcademicCalendars } from "../../slice/academicCalendarSlice";

const AcademicCalendar = () => {
  const dispatch = useDispatch();
  const { calendars, loading, error } = useSelector(
    (state) => state.academicCalendar
  );

  useEffect(() => {
    dispatch(fetchAcademicCalendars());
  }, [dispatch]);

  return (
    <div className="bg-white py-16">
      {/* Heading */}
      <div className="bg-green-100 pb-2">
        <Reveal>
          <h2
            className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold 
                         bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent 
                         bg-clip-text mb-10 tracking-wide pt-20"
          >
            Academic Calendar
            <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
          </h2>
        </Reveal>
      </div>

      {/* Banner */}
      <Reveal>
        <img
          src={academicsection}
          alt="School Banner"
          className="w-full h-[580px] object-cover rounded-lg shadow-xl"
        />
      </Reveal>

      {/* Loading & Error */}
      {loading && <p className="text-center mt-8 text-lg">Loading...</p>}
      {error && (
        <p className="text-center mt-8 text-red-500 text-lg">{error}</p>
      )}

      {/* Calendar Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12">
        {calendars.map((monthData) => (
          <Reveal key={monthData.id}>
            <div
              className="p-6 bg-blue-50 rounded-3xl shadow-2xl hover:shadow-3xl 
                   transition-all duration-300 transform hover:-translate-y-2
                   border-l-4 border-b-4 border-[#EF4444]"
            >
              {/* Month Heading */}
              <h3 className="text-2xl font-bold text-[#008300] mb-4 text-center bg-green-100 px-4 py-2 rounded-lg">
                {monthData.month}
              </h3>

              {/* Events */}
              {monthData.title1 || monthData.title2 || monthData.title3 ? (
                <ul className="list-disc pl-5 text-gray-700 space-y-2 text-lg">
                  {monthData.title1 && <li>{monthData.title1}</li>}
                  {monthData.title2 && <li>{monthData.title2}</li>}
                  {monthData.title3 && <li>{monthData.title3}</li>}
                </ul>
              ) : (
                <p className="text-gray-500 italic text-center text-lg">
                  No scheduled events
                </p>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      {/* Extra Info Section */}
      <section className="max-w-7xl mx-auto px-6 mt-16">
        <Reveal>
          <p className="mb-10 text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans text-justify px-4 sm:px-6 lg:px-20">
            At{" "}
            <span className="text-[#EF4444] font-semibold">
              The Oriental School
            </span>
            , we believe that learning goes beyond textbooks. Our{" "}
            <span className="text-[#EF4444] font-semibold">
              Academic Calendar
            </span>{" "}
            is thoughtfully planned to ensure students stay engaged throughout
            the year. Each month features a blend of{" "}
            <span className="text-[#EF4444] font-semibold">
              educational events, competitions, and cultural celebrations
            </span>
            . These activities encourage students to participate actively,
            develop creativity, and achieve their full potential. Through
            workshops, assessments, and festivals, we nurture{" "}
            <span className="text-[#EF4444] font-semibold">
              discipline, curiosity, and holistic growth
            </span>
            . The calendar helps students organize their time effectively and
            stay motivated for{" "}
            <span className="text-[#EF4444] font-semibold">
              academic excellence
            </span>
            .
          </p>
        </Reveal>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <Reveal>
            <div className="p-6 bg-red-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all text-center">
              <h3 className="text-xl font-bold text-[#1a237e] mb-2">
                Examination Schedule
              </h3>
              <p className="text-gray-700">
                All term exams and assessments are scheduled with sufficient
                preparation time.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="p-6 bg-red-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all text-center">
              <h3 className="text-xl font-bold text-[#1a237e] mb-2">
                Cultural Events
              </h3>
              <p className="text-gray-700">
                Students participate in various cultural and literary events to
                enhance creativity.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="p-6 bg-red-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all text-center">
              <h3 className="text-xl font-bold text-[#1a237e] mb-2">
                Sports & Activities
              </h3>
              <p className="text-gray-700">
                Annual sports meet, inter-school competitions, and physical
                education sessions are included.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default AcademicCalendar;
