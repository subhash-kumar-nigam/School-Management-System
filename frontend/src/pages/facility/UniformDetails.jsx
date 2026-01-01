// src/pages/uniforms/UniformDetails.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUniforms } from "../../slice/uniformSlice";
import Reveal from "../../components/Reveal";

const UniformDetails = () => {
  const dispatch = useDispatch();

  // ✅ Ensure uniforms is always an array
  const { uniforms, loading, error } = useSelector((state) => {
    const data = state.uniforms;
    return {
      uniforms: Array.isArray(data?.uniforms) ? data.uniforms : [],
      loading: data?.loading ?? false,
      error: data?.error ?? null,
    };
  });

  useEffect(() => {
    dispatch(fetchUniforms());
  }, [dispatch]);

  if (loading) return <p className="text-center py-4">Loading uniforms…</p>;
  if (error) return <p className="text-center text-red-500">Error: {error}</p>;

  return (
    <>
      <Reveal>
        <p className="mt-10 mb-6 text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans text-justify px-4 sm:px-6 lg:px-20">
          Our{" "}
          <span className="text-[#EF4444] font-semibold">school uniform</span>{" "}
          promotes a sense of unity, discipline, and pride among students. The
          uniform is designed to be{" "}
          <span className="text-[#EF4444] font-semibold">
            comfortable, durable,
          </span>{" "}
          and suitable for all weather conditions. Each grade has a specific
          uniform that reflects the{" "}
          <span className="text-[#EF4444] font-semibold">
            school’s identity
          </span>{" "}
          and values. Wearing the uniform encourages{" "}
          <span className="text-[#EF4444] font-semibold">
            equality and focus
          </span>{" "}
          in the learning environment. Accessories such as badges and ties are
          included to enhance the{" "}
          <span className="text-[#EF4444] font-semibold">
            professional appearance
          </span>{" "}
          of students. Parents are guided on uniform care and maintenance to
          ensure students always look{" "}
          <span className="text-[#EF4444] font-semibold">
            presentable and confident
          </span>
          .
        </p>
      </Reveal>

      <div className="max-w-6xl mx-auto p-6">
        {uniforms.length === 0 ? (
          <p className="text-center text-gray-600">
            No uniform data available.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {uniforms.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transform transition duration-300 hover:scale-105 overflow-hidden flex flex-col md:flex-row"
              >
                {/* Image */}
                {item.image && (
                  <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
                    <img
                      src={`${process.env.REACT_APP_BACKEND_URL_REL}uniforms/${item.image}`}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="md:w-1/2 p-6 flex flex-col justify-center space-y-3">
                  <p className="text-2xl font-bold text-[#1a237e]">
                    {item.class_name}
                  </p>

                  <p className="text-gray-700">
                    <span className="font-medium text-[#EF4444]">Days:</span>{" "}
                    {item.days}
                  </p>

                  <p className="text-gray-700">
                    <span className="text-[#008300] font-bold text-lg">
                      {item.person}
                    </span>
                  </p>

                  <p className="text-gray-800 text-justify">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default UniformDetails;
