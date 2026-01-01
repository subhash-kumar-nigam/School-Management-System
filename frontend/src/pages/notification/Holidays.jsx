import React from 'react';
import Reveal from '../../components/Reveal';
import holiday from "../../assets/images/holiday.jpg";
import HolidaysDetails from "./HolidaysDetails"

const Holidays = () => {
  return (
    <div>
        <div>
        <div className="bg-green-100 pb-2 pt-12">
          <Reveal>
            <h2
              className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold 
            bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
            mb-10 tracking-wide pt-20"
            >
              Holidays and Vacations
              <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
            </h2>
          </Reveal>
        </div>

        {/* ========= BANNER ========= */}
        <Reveal>
          <img
            src={holiday}
            alt="School Banner"
            className="w-full h-[680px] object-cover"
          />
        </Reveal>
      </div>
      <p className="mt-10 text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans text-justify px-4 sm:px-6 lg:px-20">
  Our <span className="text-[#EF4444] font-semibold">holidays and vacations</span> are planned to provide students with a balanced schedule of rest and recreation.  
  They offer opportunities for <span className="text-[#EF4444] font-semibold">family bonding, travel,</span> and pursuing personal interests.  
  The academic calendar clearly lists <span className="text-[#EF4444] font-semibold">seasonal breaks, festival holidays,</span> and short vacations.  
  These periods encourage students to <span className="text-[#EF4444] font-semibold">refresh their minds</span> and return to school with renewed energy.  
  Special activities and workshops are sometimes organized during vacations to promote <span className="text-[#EF4444] font-semibold">learning beyond the classroom</span>.  
  Following the vacation schedule ensures <span className="text-[#EF4444] font-semibold">academic continuity</span> and helps students plan their time efficiently.
</p>


      {/* ========= HOLIDAY CARDS ========= */}
    
    <HolidaysDetails/>

    </div>
  );
}

export default Holidays;
