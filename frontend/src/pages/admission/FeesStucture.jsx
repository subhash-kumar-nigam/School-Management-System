import React from "react";
import Reveal from "../../components/Reveal";
import fees from "../../assets/images/fees.jpg";
import FeeStructure from "./FeeStructureUpdated";

// const feeData = [
//   {
//     className: "Nursery",
//     admission: 5000,
//     tuition: 18000,
//     installment1: 6000,
//     installment2: 6000,
//     installment3: 6000,
//     exam: 1000,
//     extra: 2000,
//   },
//   {
//     className: "LKG",
//     admission: 6000,
//     tuition: 20000,
//     installment1: 7000,
//     installment2: 7000,
//     installment3: 6000,
//     exam: 1200,
//     extra: 2000,
//   },
//   {
//     className: "UKG",
//     admission: 6000,
//     tuition: 22000,
//     installment1: 8000,
//     installment2: 7000,
//     installment3: 7000,
//     exam: 1500,
//     extra: 2500,
//   },
//   {
//     className: "Class 1",
//     admission: 7000,
//     tuition: 24000,
//     installment1: 8000,
//     installment2: 8000,
//     installment3: 8000,
//     exam: 2000,
//     extra: 3000,
//   },
//   {
//     className: "Class 12",
//     admission: 12000,
//     tuition: 48000,
//     installment1: 16000,
//     installment2: 16000,
//     installment3: 16000,
//     exam: 4000,
//     extra: 5000,
//   },
// ];

const FeesStructure = () => {
  return (
    <div>
      {/* ===== Heading ===== */}
      <div className="bg-green-100 pb-2 pt-12">
        <Reveal>
          <h2 className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold
          bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text
          mb-10 tracking-wide pt-20">
            Fees Structure
            <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
          </h2>
        </Reveal>
      </div>

      {/* ===== Banner ===== */}
      <Reveal>
        <img
          src={fees}
          alt="Fees Banner"
          className="w-full h-[420px] object-cover"
        />
      </Reveal>
           

         <p className="mt-10 text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans text-justify px-4 sm:px-6 lg:px-20">
  Our <span className="text-[#EF4444] font-semibold">fees structure</span> is designed to be <span className="text-[#EF4444] font-semibold">transparent and affordable</span> for all families.  
  It covers <span className="text-[#EF4444] font-semibold">tuition, extracurricular activities, transport, and other facilities</span> provided by the school.  
  Clear details ensure parents can <span className="text-[#EF4444] font-semibold">plan their finances effectively</span> for the entire academic year.  
  The structure is periodically updated to reflect <span className="text-[#EF4444] font-semibold">new programs and resources</span> offered by the school.  
  Timely payments help students access <span className="text-[#EF4444] font-semibold">all facilities without interruptions</span> and maintain smooth school operations.  
  Our goal is to ensure a <span className="text-[#EF4444] font-semibold">fair, consistent, and well-communicated fee system</span> for every student and parent.
</p>
  
      

      <FeeStructure/>
    </div>
  );
};

export default FeesStructure;
