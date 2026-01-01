import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBoardMessages } from "../../slice/boardMessageSlice"; // your slice
import Reveal from "../../components/Reveal";

const BoardMassage = () => {
  const dispatch = useDispatch();

  const { boardMessages, loading, error } = useSelector(
    (state) => state.boardMessages
  );

  useEffect(() => {
    dispatch(fetchBoardMessages());
  }, [dispatch]);

  if (loading)
    return <p className="text-center text-gray-500 mt-10">Loading...</p>;
  if (error)
    return <p className="text-center text-red-500 mt-10">{error}</p>;

  return (
    <div className="bg-white py-16">
      <div className="bg-green-100 pb-2 pt-2">
        <Reveal>
          <h2
            className="pt-10 text-center text-3xl md:text-4xl font-extrabold 
            bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
            mb-10 tracking-wide"
          >
            Message from Board
            <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
          </h2>
        </Reveal>

        {boardMessages[0]?.description && (
          <Reveal>
            <p className="text-center text-gray-600 mb-12">
              {boardMessages[0].description}
            </p>
          </Reveal>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-6 space-y-20 mt-10">
        {boardMessages.map((msg) => (
          <div
            key={msg.id}
            className="grid md:grid-cols-2 gap-10 items-start"
          >
            {/* Image */}
            <Reveal>
              <img
                src={`${process.env.REACT_APP_BACKEND_URL_REL}boardMessages/${msg.image}`}
                
                alt={msg.name}
                className="w-full max-w-sm rounded-xl shadow-lg"
              />
            </Reveal>

            {/* Text */}
            <div>
              <div className="text-justify border-l-4 border-[#EF4444] pl-6 space-y-6 text-gray-700 text-lg leading-relaxed italic">
                <Reveal>
                  <p>{msg.description}</p>
                </Reveal>
              </div>

              <p className="mt-4 font-bold text-[#EF4444] text-xl">
                – {msg.name}
              </p>
            </div>
          </div>
        ))}


       <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans text-justify px-4 sm:px-6 lg:px-20">
  The <span className="text-[#EF4444] font-semibold">Board of Directors</span> is committed to maintaining the highest standards of <span className="text-[#EF4444] font-semibold">education and governance</span> at our school.  
  They ensure that every student receives a <span className="text-[#EF4444] font-semibold">safe, nurturing, and innovative learning environment</span>.  
  The Board actively supports <span className="text-[#EF4444] font-semibold">teachers, staff, and management</span> to achieve excellence in academics and co-curricular activities.  
  Through their guidance, the school continuously <span className="text-[#EF4444] font-semibold">adopts modern teaching practices</span> and educational policies.  
  Their vision is to foster <span className="text-[#EF4444] font-semibold">holistic development</span> in every student, empowering them to be responsible and capable global citizens.  
  The Board’s consistent encouragement ensures that our school remains a symbol of <span className="text-[#EF4444] font-semibold">achievement, innovation, and integrity</span>.
</p>

        {/* ================= VISION / MISSION / VALUES ================= */}
        <div className="grid md:grid-cols-3 gap-8 pt-10">
          <div className="bg-white rounded-xl shadow-2xl p-6 text-center">
            <h3 className="text-xl font-bold text-[#EF4444] mb-2">Vision</h3>
            <p className="text-gray-600">
              To nurture holistic development and academic excellence.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <h3 className="text-xl font-bold text-[#EF4444] mb-2">Mission</h3>
            <p className="text-gray-600">
              Empowering future leaders through innovative learning.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <h3 className="text-xl font-bold text-[#EF4444] mb-2">Values</h3>
            <p className="text-gray-600">
              Integrity, Creativity, Discipline, Compassion.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoardMassage;
