import React from 'react';
import Reveal from '../../components/Reveal';
import notification from "../../assets/images/notification.jpg";
import SchoolNotificationUpdated from "./SchoolNotificationUpdated"

const SchoolNotification = () => {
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
           School Notification 
              <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
            </h2>
          </Reveal>
        </div>

        {/* ========= BANNER ========= */}
        <Reveal>
          <img
            src={notification}
            alt="School Banner"
            className="w-full h-[680px] object-cover"
          />
        </Reveal>
      </div>
      <p className="mt-10 text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans text-justify px-4 sm:px-6 lg:px-20">
  Our <span className="text-[#EF4444] font-semibold">school notifications</span> keep students, parents, and staff updated on all important events and announcements.  
  These include <span className="text-[#EF4444] font-semibold">circulars, upcoming programs, fee reminders,</span> and policy updates.  
  Timely notifications help everyone stay <span className="text-[#EF4444] font-semibold">informed and organized</span> throughout the academic year.  
  Notifications also highlight <span className="text-[#EF4444] font-semibold">exam schedules, holidays, parent-teacher meetings,</span> and other essential information.  
  By following these updates, students and parents can <span className="text-[#EF4444] font-semibold">plan ahead and avoid last-minute confusion</span>.  
  Our system ensures that all communications are <span className="text-[#EF4444] font-semibold">clear, timely, and easily accessible</span> to the school community.
</p>

      {/* ========= SCHOOL NOTIFICATIONS ========= */}
      <SchoolNotificationUpdated/>

    </div>
  );
}

export default SchoolNotification;
