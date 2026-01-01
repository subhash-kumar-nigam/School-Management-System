import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchInfrastructures } from "../../slice/infrastructureSlice";

import Reveal from "../../components/Reveal";
import transport from "../../assets/images/about1.avif";

const InfrastructureImages = () => {
  const dispatch = useDispatch();
  const { infrastructures, loading, error } = useSelector(
    (state) => state.infrastructures
  );

  useEffect(() => {
    dispatch(fetchInfrastructures());
  }, [dispatch]);

  if (loading) return <p className="text-center py-4">Loading…</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <>
      <div>
        <div className="bg-green-100 pb-2">
          <Reveal>
            <h2
              className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold 
              bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
              mb-10 tracking-wide pt-30"
            >
              School Infrastructure
              <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
            </h2>
          </Reveal>
        </div>

        <Reveal>
          <img
            src={transport}
            alt="School Banner"
            className="w-full h-auto object-cover"
          />
        </Reveal>
      </div>
      <p className="mt-10 mb-10 text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans text-justify px-4 sm:px-6 lg:px-20">
  Our <span className="text-[#EF4444] font-semibold">School Infrastructure</span> is designed to provide a safe, modern, and stimulating environment for learning.  
  Spacious classrooms, well-equipped laboratories, and a state-of-the-art library support both academic and co-curricular activities.  
  Sports facilities, auditoriums, and creative activity centers encourage <span className="text-[#EF4444] font-semibold">holistic development</span> of our students.  
  The campus is equipped with advanced technology, smart classrooms, and digital resources to enhance teaching and learning.  
  Green spaces, gardens, and eco-friendly initiatives make our school environment <span className="text-[#EF4444] font-semibold">healthy and inspiring</span>.  
  Overall, our infrastructure fosters <span className="text-[#EF4444] font-semibold">creativity, collaboration, and excellence</span> in every student.
</p>


      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          {!Array.isArray(infrastructures) || infrastructures.length === 0 ? (
            <p className="text-center text-gray-600">No data available.</p>
          ) : (
            infrastructures.map((item, index) => (
              <div
                key={item.id}
                className={`mb-16 flex flex-col md:flex-row items-center gap-12 
                  ${index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"}`}
              >
                <h2 className="flex-1 text-4xl md:text-5xl font-extrabold text-[#EF4444] text-center md:text-left">
                  {item.title}
                </h2>

                {item.image && (
                  <div className="flex-1 max-w-md border-4 border-[#EF4444] rounded-xl overflow-hidden shadow-xl transform transition-transform duration-300 hover:scale-105">
                    <img
                      src={`${process.env.REACT_APP_BACKEND_URL_REL}infrastructures/${item.image}`}
                      alt={item.title}
                      className="w-full h-80 md:h-96 object-cover"
                    />
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
};

export default InfrastructureImages;
