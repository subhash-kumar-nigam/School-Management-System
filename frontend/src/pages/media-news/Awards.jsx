import React from "react";
import Reveal from "../../components/Reveal";
import awardBanner from "../../assets/images/awards.jpg";
import AwardsUpdated from "./AwardsUpdated";

const Awards = () => {
  return (
    <div className="bg-white">
      {/* ================= HEADING ================= */}
      <div className="bg-green-100 pb-2 pt-12">
        <Reveal>
          <h2
            className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold 
            bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
            mb-10 tracking-wide pt-20"
          >
            Achievements & Awards
            <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
          </h2>
        </Reveal>
      </div>

      {/* ================= BANNER ================= */}
      <Reveal>
        <img
          src={awardBanner}
          alt="School Achievements Banner"
          className="w-full max-h-[500px] object-cover rounded-2xl shadow-2xl"
        />
      </Reveal>

      {/* ================= AWARDS CARDS ================= */}
      <AwardsUpdated />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 mt-10 mb-10">
        <p className="text-gray-700 text-base sm:text-lg md:text-xl lg:text-xl leading-relaxed font-sans text-justify">
          At our school, we take pride in the{" "}
          <span className="text-[#EF4444] font-semibold">
            outstanding achievements
          </span>{" "}
          of our students and faculty. Our{" "}
          <span className="text-[#EF4444] font-semibold">awards</span> reflect
          excellence in{" "}
          <span className="text-[#EF4444] font-semibold">academics</span>,
          sports, arts, and co-curricular activities. We celebrate every
          milestone, from{" "}
          <span className="text-[#EF4444] font-semibold">
            top board exam results
          </span>{" "}
          to outstanding performances in competitions. Our commitment to
          nurturing <span className="text-[#EF4444] font-semibold">talent</span>{" "}
          ensures that each student reaches their full potential. These
          recognitions motivate our students to aim higher and continue striving
          for <span className="text-[#EF4444] font-semibold">excellence</span>.
          Through consistent hard work and{" "}
          <span className="text-[#EF4444] font-semibold">dedication</span>, our
          school has become a symbol of{" "}
          <span className="text-[#EF4444] font-semibold">
            achievement and success
          </span>
          .
        </p>
      </div>
    </div>
  );
};

export default Awards;
