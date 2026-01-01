// src/pages/syllabus/Syllabus.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSyllabus } from "../../slice/syllabusSlice";
import Reveal from "../../components/Reveal";
import transport from "../../assets/images/syllabus.jpg";

const Syllabus = () => {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.syllabus);

  const [openClass, setOpenClass] = useState(null);

  useEffect(() => {
    dispatch(fetchSyllabus());
  }, [dispatch]);

  const toggleClass = (className) => {
    setOpenClass(openClass === className ? null : className);
  };

  return (
    <>
      {/* Heading */}
        <div className="bg-green-100 pb-2 pt-12">
        <Reveal>
          <h2
            className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold 
            bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
            mb-10 tracking-wide pt-20"
          >
         School Syllabus
            <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
          </h2>
        </Reveal>
      </div>

      {/* Banner */}
      <Reveal>
        <img
          src={transport}
          alt="Syllabus Banner"
          className="w-full h-[420px] md:h-[480px] object-cover"
        />
      </Reveal>

     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-8">
  <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans text-justify">
    Our <span className="text-[#EF4444] font-semibold">School Syllabus</span> is designed to provide a comprehensive and well-rounded education from nursery to class 12.  
    It focuses on <span className="text-[#EF4444] font-semibold">academic excellence</span>, practical knowledge, and the holistic development of every student.  
    Students are encouraged to explore <span className="text-[#EF4444] font-semibold">critical thinking</span>, creativity, and problem-solving skills through engaging lessons and activities.  
    Each grade has a carefully structured <span className="text-[#EF4444] font-semibold">curriculum</span> that balances core subjects, arts, sports, and co-curricular activities.  
    Our syllabus ensures that students are well-prepared for <span className="text-[#EF4444] font-semibold">examinations</span>, competitions, and life beyond school.  
    By following this curriculum, students develop <span className="text-[#EF4444] font-semibold">discipline, knowledge, and confidence</span> to achieve their full potential.
  </p>
</div>



    
   <section className="bg-gray-50 py-12">
  <div className="container mx-auto px-6">
    {loading && <p className="text-center">Loading syllabus...</p>}
    {error && <p className="text-red-600 text-center">{error}</p>}

    {list.length > 0 ? (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {list.map((item, index) => {
          const subjects = [
            item.subject1,
            item.subject2,
            item.subject3,
            item.subject4,
            item.subject5,
            item.subject6,
          ].filter(Boolean);

          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all p-5
                border-l-4 border-b-4 border-[#EF4444]"
            >
              {/* Class Name with background */}
              <h3 className="text-2xl font-bold text-[#008300] mb-4 text-center bg-green-100 py-2 px-4 rounded-lg">
                {item.class_name}
              </h3>
              <div className="h-0.5 w-full bg-gray-200 mb-4"></div>

              {/* Subjects */}
              <div className="space-y-2">
                {subjects.length > 0 ? (
                  subjects.map((sub, i) => (
                    <div
                      key={i}
                      className="p-3 bg-gray-100 rounded-lg border border-red-200 text-gray-800"
                    >
                      {sub}
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center">No subjects found</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    ) : (
      !loading && <p className="text-center text-gray-500">No syllabus available.</p>
    )}
  </div>
</section>


      {/* Tips Section */}
      <section className="bg-gray-100 py-12">
        <div className="container mx-auto px-6">
          
           <h4
            className="text-center text-xl md:text-2xl lg:text-3xl font-extrabold 
            bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
            mb-10 tracking-wide "
          >
          Important Tips & Notes
            <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Study Regularly",
                text: "Complete small portions daily for better understanding.",
              },
              {
                title: "Practice & Revise",
                text: "Revision helps in long-term memory and better scores.",
              },
              {
                title: "Focus on Weak Areas",
                text: "Spend extra time on subjects you find challenging.",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all"
              >
                <h3 className="text-xl font-semibold text-[#1a237e] mb-3">
                  {card.title}
                </h3>
                <p className="text-gray-700">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Syllabus;
