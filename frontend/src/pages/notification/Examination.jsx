import React from 'react';
import Reveal from '../../components/Reveal';
import examination from "../../assets/images/examnination1.jpg";
import ExaminationUpdates from './ExaminationUpdates';

const Examination = () => {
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
             Examination Updates
              <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
            </h2>
          </Reveal>
        </div>

        {/* ========= BANNER ========= */}
        <Reveal>
          <img
            src={examination}
            alt="School Banner"
            className="w-full h-[680px] object-cover"
          />
        </Reveal>
      </div>

      <p className="mt-10 text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans text-justify px-4 sm:px-6 lg:px-20">
  Our <span className="text-[#EF4444] font-semibold">examination updates</span> keep students and parents informed about important academic schedules.  
  They include <span className="text-[#EF4444] font-semibold">exam dates, syllabus coverage, and evaluation methods</span> for each class.  
  Regular notifications ensure students can <span className="text-[#EF4444] font-semibold">plan their studies effectively</span> and prepare systematically.  
  Updates also cover <span className="text-[#EF4444] font-semibold">results announcements, re-evaluation procedures,</span> and other related notices.  
  Timely information helps in reducing anxiety and promotes <span className="text-[#EF4444] font-semibold">academic discipline</span> among students.  
  Following these updates ensures that every student stays <span className="text-[#EF4444] font-semibold">on track and ready for assessments</span>.
</p>

      {/* ========= EXAMINATION CARDS ========= */}
     <ExaminationUpdates/>

    </div>
  );
}

export default Examination;
