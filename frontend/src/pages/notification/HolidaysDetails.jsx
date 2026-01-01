import React, { useEffect, useState } from "react";
import axios from "axios";
import Reveal from "../../components/Reveal";
// import holidayBanner from "../../assets/images/school-holiday.jpg";

const Holidays = () => {
  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHolidays = async () => {
      try {
        const res = await axios.get(
          `${process.env.REACT_APP_BACKEND_URL}holidays`
        ); // Using environment variable
        const formattedHolidays = res.data.map((h) => ({
          title: h.title,
          dateRange: h.duration,
          studentDate: h.student,
          teacherDate: h.teacher,
        }));
        setHolidays(formattedHolidays);
      } catch (err) {
        console.error("Error fetching holidays:", err);
        setError("Failed to load holidays");
      } finally {
        setLoading(false);
      }
    };

    fetchHolidays();
  }, []);

  return (
    <div>

     

      {/* Banner Image */}
    

      {/* Holiday Cards */}
      <section className="py-16 px-6 md:px-20">
        {loading && (
          <p className="text-center text-gray-400 mt-10">Loading holidays...</p>
        )}
        {error && <p className="text-center text-red-500 mt-10">{error}</p>}
        {!loading && !holidays.length && !error && (
          <p className="text-center text-gray-500 mt-10">No holidays found!</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
          {holidays.map((holidayItem, index) => (
            <Reveal key={index}>
              <div className="border-l-4 border-[#EF4444] bg-white rounded-lg shadow-sm p-5 transform transition-transform duration-300 hover:scale-105 hover:shadow-md">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {holidayItem.title}
                </h3>
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-medium text-gray-700">
                    Holiday Duration:{" "}
                  </span>
                  {holidayItem.dateRange}
                </p>
                <p className="text-sm text-red-700">
                  🎓 <span className="font-medium">Students:</span>{" "}
                  {holidayItem.studentDate}
                </p>
                <p className="text-sm text-blue-700">
                  👨‍🏫 <span className="font-medium">Teachers:</span>{" "}
                  {holidayItem.teacherDate}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Holidays;
