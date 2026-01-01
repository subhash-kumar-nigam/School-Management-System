import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEvents } from "../../slice/eventSlice";
import Reveal from "../../components/Reveal";
import transport from "../../assets/images/event.jpg";

const CulturalActivities = () => {
  const dispatch = useDispatch();
  const { events, loading, error } = useSelector((state) => state.events);

  const [visibleEvents, setVisibleEvents] = useState(4);

  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch]);

  const handleToggleView = () => {
    if (visibleEvents >= events.length) {
      setVisibleEvents(4);
    } else {
      setVisibleEvents(events.length);
    }
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <div className="bg-gradient-to-r from-[#fde0d6] to-[#fce4d8] pb-2">
        <div className="bg-green-100 pb-2 pt-12">
          <Reveal>
            <h2 className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text mb-10 tracking-wide pt-20">
             Events & Activity
              <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
            </h2>
          </Reveal>
        </div>

        {/* ================= BANNER ================= */}
        <Reveal>
          <img
            src={transport}
            alt="School Banner"
            className="w-full h-full object-cover"
          />
        </Reveal>
      </div>

      {/* paragraph  */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-8">
        <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans text-justify">
          Stay informed with the latest{" "}
          <span className="text-[#EF4444] font-semibold">news</span> and{" "}
          <span className="text-[#EF4444] font-semibold">updates</span> from our
          school. We regularly share announcements about{" "}
          <span className="text-[#EF4444] font-semibold">events</span>,
          achievements, and important{" "}
          <span className="text-[#EF4444] font-semibold">notices</span>. Our
          commitment to keeping parents, students, and faculty{" "}
          <span className="text-[#EF4444] font-semibold">informed</span> ensures
          transparency and engagement. From academic milestones to
          extracurricular highlights, every piece of information is shared to
          celebrate{" "}
          <span className="text-[#EF4444] font-semibold">success</span> and
          progress. Stay connected and up-to-date with all the{" "}
          <span className="text-[#EF4444] font-semibold">happenings</span> at
          our school, fostering a thriving community of learners.
        </p>
      </div>

      {/* ================= EVENTS SECTION ================= */}
      <section className="bg-white py-16 px-6 md:px-20">
        {loading && (
          <p className="text-center text-gray-400">Loading events...</p>
        )}
        {error && <p className="text-center text-red-500">{error}</p>}
        {!loading && Array.isArray(events) && events.length === 0 && !error && (
          <p className="text-center text-red-500">No activities found!</p>
        )}

        <div className="space-y-8">
          {Array.isArray(events) &&
            events.slice(0, visibleEvents).map((activity, index) => (
              <Reveal key={index}>
                <div className="flex flex-col md:flex-row bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition transform hover:scale-105">
                  {/* Left side image */}
                  <div className="md:w-1/3 h-64 md:h-auto">
                    <img
                      src={`${process.env.REACT_APP_BACKEND_URL_REL}events/${activity.picture}`}
                      alt={activity.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Right side content */}
                  <div className="md:w-2/3 p-6 flex flex-col justify-center space-y-2">
                    <p className="text-md font-bold text-gray-900 font-medium">
                      Date: {activity.event_date}
                    </p>
                    <p className="text-lg text-[#EF4444] font-medium">
                      {activity.heading}
                    </p>
                    <h3 className="text-lg font-bold text-[#008300]">
                      {activity.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line text-justify">
                      {activity.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
        </div>

        {Array.isArray(events) && events.length > 4 && (
          <div className="text-center mt-8">
            <Reveal>
              <button
                onClick={handleToggleView}
                className="px-6 py-3 bg-[#EF4444] text-white text-lg font-semibold rounded-full hover:bg-[#EF4444] transition duration-300"
              >
                {visibleEvents >= events.length ? "View Less" : "View More"}
              </button>
            </Reveal>
          </div>
        )}
      </section>
    </>
  );
};

export default CulturalActivities;
