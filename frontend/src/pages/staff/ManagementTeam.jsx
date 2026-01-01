import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchManagementTeam } from "../../slice/managementSlice";
import Reveal from "../../components/Reveal";
import transport from "../../assets/images/managemnet.jpg";

const ManagementTeam = () => {
  const dispatch = useDispatch();
  const { team, loading, error } = useSelector((state) => state.management);

  useEffect(() => {
    dispatch(fetchManagementTeam());
  }, [dispatch]);

  return (
    <div className="bg-white">
      {/* Banner Section */}
      <div className="bg-green-100 pb-2 pt-12">
        <Reveal>
          <h2
            className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold 
            bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
            mb-10 tracking-wide pt-20"
          >
            Staff and Management
            <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
          </h2>
        </Reveal>
      </div>

      {/* Banner */}
      <Reveal>
        <img
          src={transport}
          alt="School Banner"
          className="w-full h-[650px] object-cover rounded-lg shadow-lg"
        />
      </Reveal>

      <p className="mt-10 text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans text-justify px-4 sm:px-6 lg:px-20">
  Our <span className="text-[#EF4444] font-semibold">staff and management</span> are dedicated to providing the highest quality <span className="text-[#EF4444] font-semibold">education and care</span> for every student.  
  Each member brings <span className="text-[#EF4444] font-semibold">experience, expertise, and passion</span> to their role, ensuring holistic development.  
  The management team focuses on <span className="text-[#EF4444] font-semibold">innovative learning, discipline, and overall school growth</span>.  
  Our teachers are committed to fostering <span className="text-[#EF4444] font-semibold">curiosity, creativity, and critical thinking</span> in every classroom.  
  Together, the staff and management create a <span className="text-[#EF4444] font-semibold">supportive and nurturing environment</span> where students can thrive academically and personally.  
  Continuous training and collaboration help our team maintain <span className="text-[#EF4444] font-semibold">high standards of education and student care</span>.
</p>


      {/* Management Grid Section */}
      <section className="py-16 px-6 md:px-20">
        <div className="max-w-7xl mx-auto">
          {loading && <p className="text-gray-500 text-lg text-center">Loading management team…</p>}
          {error && <p className="text-red-500 text-lg text-center">{error}</p>}
          {!loading && !team.length && !error && (
            <p className="bg-red-500 text-white text-center py-3 rounded-md mb-8">
              No Management Members Found!
            </p>
          )}

          {/* Zig-Zag Cards */}
          <div className="flex flex-col gap-16">
            {team.map((member, index) => (
              <Reveal key={member.id}>
                <div
                  className={`flex flex-col md:flex-row items-center gap-8 ${
                    index % 2 !== 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Image */}
                  <div className="flex-shrink-0 w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden shadow-lg bg-gray-100 flex justify-center items-center">
                    {member.image ? (
                      <img
                        src={`${process.env.REACT_APP_BACKEND_URL_REL}managements/${member.image}`}
                        alt={member.name}
                        className="w-full h-full object-cover rounded-full"
                      />
                    ) : (
                      <div className="text-gray-400">No Image</div>
                    )}
                  </div>

                  {/* Text Content */}
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold text-[#1a237e] mb-2">
                      {member.name}
                    </h3>
                    <p className="text-red-600 font-semibold mb-4">{member.title}</p>
                    {member.description && (
                      <p className="text-gray-700 text-base text-justify">{member.description}</p>
                    )}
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

export default ManagementTeam;
