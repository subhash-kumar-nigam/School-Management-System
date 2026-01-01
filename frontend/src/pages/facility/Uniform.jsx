import React from "react";
import Reveal from "../../components/Reveal";
import uniform from "../../assets/images/uniform.webp";
import UniformDetails from "./UniformDetails";

const Uniform = () => {
  return (
    <>
      <div>
        <div className="bg-green-100 pb-2 pt-12">
          <Reveal>
            <h2
              className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold 
            bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
            mb-10 tracking-wide pt-20"
            >
              School Uniform
              <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
            </h2>
          </Reveal>
        </div>

        {/* ========= BANNER ========= */}
        <Reveal>
          <img
            src={uniform}
            alt="School Banner"
            className="w-full h-[680px] object-cover"
          />
        </Reveal>
      </div>

      {/* ================= UNIFORM DETAILS ================= */}
     <UniformDetails/>
    </>
  );
};

export default Uniform;
