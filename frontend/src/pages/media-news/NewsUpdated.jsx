// src/pages/news/NewsList.jsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNews } from "../../slice/newsSlice";
import { Link } from "react-router-dom";
import Reveal from "../../components/Reveal";
import transport from "../../assets/images/news1.jpg";

const NewsList = () => {
  const dispatch = useDispatch();
  const { news, loading, error } = useSelector((state) => state.news);
  const [visibleNews, setVisibleNews] = useState(4); // Show first 4 by default

  useEffect(() => {
    dispatch(fetchNews());
  }, [dispatch]);

  const handleToggleView = () => {
    setVisibleNews(visibleNews >= news.length ? 4 : news.length);
  };

  return (
    <>
      {/* Header */}
      <div className="bg-green-100 pb-2 pt-12">
        <Reveal>
          <h2
            className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold 
                         bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent 
                         bg-clip-text mb-10 tracking-wide pt-20"
          >
           Blogs & News
            <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
          </h2>
        </Reveal>
      </div>

      {/* Banner */}
      <Reveal>
        <img
          src={transport}
          alt="News Banner"
          className="w-full h-[550px] object-cover"
        />
      </Reveal>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-8">
        <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans text-justify">
          Stay updated with the latest{" "}
          <span className="text-[#EF4444] font-semibold">news and updates</span>{" "}
          from our school. From{" "}
          <span className="text-[#EF4444] font-semibold">
            academic achievements
          </span>{" "}
          and{" "}
          <span className="text-[#EF4444] font-semibold">event highlights</span>{" "}
          to{" "}
          <span className="text-[#EF4444] font-semibold">
            important announcements
          </span>{" "}
          and <span className="text-[#EF4444] font-semibold">initiatives</span>,
          we keep our students and parents informed. Our updates celebrate the{" "}
          <span className="text-[#EF4444] font-semibold">success stories</span>{" "}
          of students, teachers, and the school community. Each update reflects
          our commitment to{" "}
          <span className="text-[#EF4444] font-semibold">
            excellence, growth
          </span>
          , and continuous{" "}
          <span className="text-[#EF4444] font-semibold">improvement</span>.
          Explore our{" "}
          <span className="text-[#EF4444] font-semibold">news section</span>{" "}
          regularly to stay connected and inspired by the vibrant life of our
          school.
        </p>
      </div>

      {/* News Cards */}
      <section className="mb-12 px-4 md:px-16 mt-16">
        {loading && (
          <p className="text-center text-gray-400">Loading news...</p>
        )}
        {error && <p className="text-center text-red-500">{error}</p>}
        {!loading && Array.isArray(news) && news.length === 0 && (
          <p className="text-center text-red-500">No news available!</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Array.isArray(news) &&
            news.slice(0, visibleNews).map((item) => (
              <Reveal key={item.id}>
                <div className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition transform hover:scale-105 bg-white w-full flex flex-col">
                  {/* Image */}
                  <img
                    src={`${process.env.REACT_APP_BACKEND_URL_REL}news/${item.image}`}
                    alt={item.title}
                    className="w-full h-48 object-cover"
                  />

                  {/* Content */}
                  <div className="p-4 flex-1 flex flex-col">
                    <p className="text-xs text-blue-600 mb-2">
                      {item.publishedDate} • News Dept
                    </p>
                    <h3 className="text-lg font-bold text-[#008300] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 flex-1">
                      {item.content.substring(0, 80)}...
                    </p>
                    <Link
                      to={`/news/${item.id}`}
                      className="text-[#EF4444] font-bold hover:underline mt-3"
                    >
                      Read More &rarr;
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
        </div>

        {/* View More / Less */}
        {news.length > 3 && (
          <div className="text-center mt-8">
            <Reveal>
              <button
                onClick={handleToggleView}
                className="px-6 py-3 bg-red-600 text-white text-lg font-semibold rounded-full hover:bg-red-700 transition duration-300"
              >
                {visibleNews >= news.length ? "View Less" : "View More"}
              </button>
            </Reveal>
          </div>
        )}
      </section>
    </>
  );
};

export default NewsList;
