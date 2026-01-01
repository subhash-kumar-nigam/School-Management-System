import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAwards } from "../../slice/awardSlice";

import Reveal from "../../components/Reveal";

const Awards = () => {
  const dispatch = useDispatch();
  const { awards, loading, error } = useSelector((state) => state.awards);

  useEffect(() => {
    dispatch(fetchAwards());
  }, [dispatch]);

  return (
    <div className="bg-gradient-to-b from-blue-50 via-purple-50 to-orange-50">
      {/* Banner Section */}

      {/* Awards Grid Section */}
      <section className="py-16 px-6 md:px-20">
        <div className="max-w-7xl mx-auto text-center">
          <Reveal>
            <h2
              className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold 
bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
mb-10 tracking-wide"
            >
              Our Awards
              <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
            </h2>
          </Reveal>

          {loading && <p className="text-gray-500 text-lg">Loading awards…</p>}
          {error && <p className="text-red-500 text-lg">{error}</p>}
          {!loading && !awards.length && !error && (
            <p className="bg-red-500 text-white text-center py-3 rounded-md mb-8">
              No Awards Found!
            </p>
          )}

          {/* Awards Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {awards.map((award, idx) => (
              <Reveal key={idx}>
                <div className="group relative bg-white rounded-3xl shadow-lg overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer">
                  <div className="relative">
                    <img
                      src={`${process.env.REACT_APP_BACKEND_URL_REL}awards/${award.image}`}
                      alt={award.title}
                      className="w-full h-56 object-contain rounded-t-3xl"
                    />
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-0 group-hover:opacity-20 transition duration-500 rounded-t-3xl"></div>
                  </div>
                  <div className="p-5 flex flex-col items-start">
                    <h3 className="text-lg font-bold text-[#EF4444] group-hover:text-[#1a237e] transition-colors mb-2">
                      {award.title}
                    </h3>
                    {award.description && (
                      <p className="text-gray-600 text-sm text-justify group-hover:text-[#EF4444] transition-colors mb-3">
                        {award.description}
                      </p>
                    )}
                    <p className="mt-auto inline-block bg-[#1a237e] text-white text-sm font-semibold px-4 py-1 rounded-full">
                      Year: {award.year}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Awards;
