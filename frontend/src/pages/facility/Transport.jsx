import React from 'react';
import Reveal from '../../components/Reveal';
import transport from "../../assets/images/transport.jpg";
import BusRoute from './BusRoute';

const Transport = () => {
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
            Transport Policy
              <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
            </h2>
          </Reveal>
        </div>

        {/* ========= BANNER ========= */}
        <Reveal>
          <img
            src={transport}
            alt="School Banner"
            className="w-full h-[580px] object-cover"
          />
        </Reveal>
    </div>

    <p className="mt-10 text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans text-justify px-4 sm:px-6 lg:px-20">
  Our <span className="text-[#EF4444] font-semibold">Transport Policy</span> ensures safe, reliable, and comfortable travel for all students.  
  All vehicles are well-maintained and equipped with <span className="text-[#EF4444] font-semibold">safety features</span> and GPS tracking systems.  
  Experienced and trained drivers follow strict protocols to guarantee <span className="text-[#EF4444] font-semibold">student safety</span> at all times.  
  Pick-up and drop schedules are designed to be punctual and convenient for parents and students.  
  Our policy also encourages <span className="text-[#EF4444] font-semibold">eco-friendly travel practices</span> to reduce environmental impact.  
  Regular audits and safety drills ensure that transport services meet the highest <span className="text-[#EF4444] font-semibold">standards of security and reliability</span>.
</p>

    {/* ================= TRANSPORT INFO SECTION ================= */}
  <BusRoute/>

    </>
   
  );
}

export default Transport;
