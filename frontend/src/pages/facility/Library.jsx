import React from "react";
import Reveal from "../../components/Reveal";
import library from "../../assets/images/library.jpeg";
import library1 from "../../assets/images/library1.jpg";
import library2 from "../../assets/images/library2.jpg";
import library5 from "../../assets/images/teacher.jpg";

const Library = () => {
  return (
    <>
      {/* ================= HEADER ================= */}
      <div className="bg-green-100 pb-2 pt-12">
        <Reveal>
          <h2
            className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold 
            bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
            mb-10 tracking-wide pt-20"
          >
            School Library
            <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
          </h2>
        </Reveal>

        <Reveal>
          <img
            src={library}
            alt="School Library"
            className="w-full h-[580px] object-cover"
          />
        </Reveal>
      </div>

      {/* ================= INTRO ================= */}
      <p className="mt-12 text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed text-justify px-4 sm:px-6 lg:px-20">
        Our <span className="text-[#EF4444] font-semibold">School Library</span> is
        a knowledge hub that supports academic excellence and lifelong learning.
        It provides a peaceful, well-organized, and resource-rich environment
        where students develop
        <span className="text-[#008300] font-semibold">
          {" "}
          reading habits, research skills, and independent learning
        </span>
        .
      </p>

      {/* ================= BOOKS & READING (LEFT IMAGE / RIGHT TEXT) ================= */}
      <Reveal>
        <section className="px-4 sm:px-6 lg:px-20 mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* LEFT IMAGE */}
            <img
              src={library1}
              alt="Library Books"
              className="w-full h-[420px] object-cover rounded-3xl shadow-2xl"
            />

            {/* RIGHT CONTENT */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#EF4444] mb-6">
                Books & Reading Resources
              </h3>

              <ul className="space-y-4 text-gray-700 text-lg">
                <li>✔ Wide collection of academic textbooks</li>
                <li>✔ Reference books, encyclopedias & dictionaries</li>
                <li>✔ Story books, novels & competitive exam material</li>
                <li>✔ Subject-wise arranged and well-maintained shelves</li>
                <li>✔ Age-appropriate reading material for all classes</li>
              </ul>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ================= DIGITAL LIBRARY ================= */}
      <Reveal>
        <section className="px-4 sm:px-6 lg:px-20 mt-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* LEFT CONTENT */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#EF4444] mb-6">
                Digital Library Facilities
              </h3>

              

              <ul className="space-y-4 text-gray-700 text-lg">
                <li>✔ Computers with internet access</li>
                <li>✔ E-books & online reference material</li>
                <li>✔ Educational videos and learning portals</li>
                <li>✔ Research-based learning support</li>
                <li>✔ Safe and monitored digital usage</li>
              </ul>
            </div>

            {/* RIGHT IMAGE */}
            <img
              src={library2}
              alt="Digital Library"
              className="w-full h-[420px] object-cover rounded-3xl shadow-2xl"
            />
          </div>
        </section>
      </Reveal>

{/* ================= BOOK POLICY & LIBRARY RULES (ONE ROW) ================= */}
<Reveal>
  <section className="px-4 sm:px-6 lg:px-20 mt-24">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

      {/* ===== BOOK ISSUE / RETURN POLICY ===== */}
      <div className="bg-white shadow-xl rounded-2xl p-8">
        <h3 className="text-2xl md:text-3xl font-bold text-[#EF4444] mb-6 text-center">
          Book Issue & Return Policy
        </h3> 

         {/* Divider */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="w-16 h-[2px] bg-[#008300]"></span>
          <span className="w-3 h-3 bg-[#EF4444] rounded-full"></span>
          <span className="w-16 h-[2px] bg-[#008300]"></span>
        </div>

        <ul className="space-y-4 text-gray-700 text-lg">
          <li className="flex gap-3">
            <span className="text-[#008300] font-bold">✔</span>
            Each student can issue a limited number of books at a time.
          </li>
          <li className="flex gap-3">
            <span className="text-[#008300] font-bold">✔</span>
            Books must be returned within the specified time period.
          </li>
          <li className="flex gap-3">
            <span className="text-[#008300] font-bold">✔</span>
            Late returns may attract a fine as per library rules.
          </li>
          <li className="flex gap-3">
            <span className="text-[#008300] font-bold">✔</span>
            Lost or damaged books must be replaced or paid for.
          </li>
          <li className="flex gap-3">
            <span className="text-[#008300] font-bold">✔</span>
            Library card is mandatory for issuing books.
          </li>
          
        </ul>
      </div>

      {/* ===== LIBRARY RULES & REGULATIONS ===== */}
      <div className="bg-white shadow-xl rounded-2xl p-8">
        <h3 className="text-2xl md:text-3xl font-bold text-[#EF4444] mb-6 text-center">
          Library Rules & Regulations
        </h3>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="w-16 h-[2px] bg-[#008300]"></span>
          <span className="w-3 h-3 bg-[#EF4444] rounded-full"></span>
          <span className="w-16 h-[2px] bg-[#008300]"></span>
        </div>

        <ul className="space-y-4 text-gray-700 text-lg">
          <li className="flex gap-3">
            <span className="text-[#008300] font-bold">✔</span>
            Maintain silence inside the library at all times.
          </li>
          <li className="flex gap-3">
            <span className="text-[#008300] font-bold">✔</span>
            Handle books carefully and return them on time.
          </li>
          <li className="flex gap-3">
            <span className="text-[#008300] font-bold">✔</span>
            Library card is mandatory for book issue.
          </li>
          <li className="flex gap-3">
            <span className="text-[#008300] font-bold">✔</span>
            No food or drink is allowed inside the library.
          </li>
          <li className="flex gap-3">
            <span className="text-[#008300] font-bold">✔</span>
            Digital resources must be used responsibly.
          </li>
        </ul>
      </div>

    </div>
  </section>
</Reveal>
 

 {/* ================= LIBRARY ACHIEVEMENTS ================= */}
<Reveal>
  <section className="px-4 sm:px-6 lg:px-20 mt-24 mb-24">
    <h3 className="text-2xl md:text-3xl font-bold text-[#EF4444] mb-10 text-center">
      Library Achievements
    </h3> 

        {/* Divider */}
      <div className="flex items-center justify-center gap-4 mb-10">
        <span className="w-24 h-[2px] bg-[#008300]"></span>
        <span className="w-3 h-3 bg-[#EF4444] rounded-full"></span>
        <span className="w-24 h-[2px] bg-[#008300]"></span>
      </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">

      {[
        {
          title: "Extensive Book Collection",
          desc: "Thousands of academic, reference, and story books available."
        },
        {
          title: "Reading Culture Promotion",
          desc: "Regular reading programs and library periods for students."
        },
        {
          title: "Digital Learning Support",
          desc: "Access to e-books and online educational resources."
        },
        {
          title: "Well-Organized System",
          desc: "Systematic cataloging and easy book accessibility."
        },
        {
          title: "Student-Friendly Environment",
          desc: "Peaceful atmosphere encouraging focused learning."
        },
        {
          title: "Academic Support Hub",
          desc: "Strong support for projects, research, and competitions."
        }
      ].map((item, i) => (
        <div
          key={i}
          className="bg-white shadow-lg rounded-2xl p-6 text-center border-t-4 border-[#008300]"
        >
          <div className="text-3xl mb-3">📚</div>
          <h4 className="font-bold text-lg mb-2">{item.title}</h4>
          <p className="text-gray-600 text-sm">{item.desc}</p>
        </div>
      ))}

    </div>
  </section>
</Reveal>


     {/* ================= LIBRARY TIMINGS ================= */}
<Reveal>
  <section className="px-4 sm:px-6 lg:px-20 mt-24">
    {/* Heading */}
    <h3 className="text-2xl md:text-3xl font-bold text-[#EF4444] mb-6 text-center">
      Library Timings
    </h3>

    {/* Divider */}
    <div className="flex items-center justify-center gap-4 mb-14">
      <span className="w-24 h-[2px] bg-[#008300]"></span>
      <span className="w-3 h-3 bg-[#EF4444] rounded-full"></span>
      <span className="w-24 h-[2px] bg-[#008300]"></span>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">

      {/* LEFT: INFO CARD */}
      <div className="bg-green-50 border-l-4 border-[#008300] rounded-2xl p-8 shadow-md">
        <div className="flex items-center gap-4 mb-4">
          <div className="text-3xl">⏰</div>
          <h4 className="text-xl font-bold text-[#008300]">
            Library Working Hours
          </h4>
        </div>

        <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6">
          The school library operates on fixed timings to ensure a disciplined
          and quiet learning environment. Students are encouraged to utilize
          library hours effectively for
          <span className="text-[#EF4444] font-semibold">
            {" "}
            reading, research, and self-study
          </span>
          .
        </p>

        <ul className="space-y-3 text-gray-700 text-base md:text-lg">
          <li className="flex gap-3">
            <span className="text-[#008300] font-bold">✔</span>
            Timings strictly followed on all working days
          </li>
          <li className="flex gap-3">
            <span className="text-[#008300] font-bold">✔</span>
            Separate timings for weekdays and weekends
          </li>
          <li className="flex gap-3">
            <span className="text-[#008300] font-bold">✔</span>
            Students must follow entry and exit schedules
          </li>
        </ul>
      </div>

      {/* RIGHT: TIMINGS TABLE */}
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden">
        {[
          ["Monday – Friday", "9:00 AM – 4:00 PM"],
          ["Saturday", "9:00 AM – 1:00 PM"],
          ["Sunday", "Closed"]
        ].map(([day, time], i) => (
          <div
            key={i}
            className="flex justify-between items-center px-6 py-5 border-b last:border-none hover:bg-green-50 transition"
          >
            <span className="font-semibold text-[#008300]">{day}</span>
            <span className="text-gray-700">{time}</span>
          </div>
        ))}
      </div>

    </div>
  </section>
</Reveal>


 
{/* ================= LIBRARIAN & LIBRARY STAFF (ONE ROW) ================= */}
<Reveal>
  <section className="px-4 sm:px-6 lg:px-20 mt-24 mb-24">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

      {/* ===== LEFT: LIBRARIAN PROFILE ===== */}
      <div className="bg-white shadow-xl rounded-2xl p-8 flex flex-col md:flex-row gap-8 items-center">
        {/* Profile Image */}
        <img
          src={library5}
          alt="Librarian"
          className="w-40 h-40 rounded-full object-cover border-4 border-[#008300]"
        />

        {/* Profile Content */}
        <div>
          <h3 className="text-2xl font-bold text-[#EF4444]">
            Mrs. Sunita Sharma
          </h3>
          <p className="text-[#008300] font-semibold mb-3">
            Head Librarian
          </p>

          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            Mrs. Sunita Sharma has extensive experience in library management and
            student learning support. She assists students in selecting suitable
            books, reference materials, and promotes a strong reading culture
            within the school.
          </p>
        </div>
      </div>

      {/* ===== RIGHT: LIBRARY STAFF ===== */}
      <div>
        <h3 className="text-2xl md:text-3xl font-bold text-[#EF4444] mb-8 text-center">
          Library Staff
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { name: "Mr. Ramesh Kumar", role: "Assistant Librarian" },
            { name: "Ms. Pooja Verma", role: "Library Assistant" },
            
          ].map((staff, i) => (
            <div
              key={i}
              className="bg-white shadow-lg rounded-2xl p-6 text-center"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center text-2xl mb-4">
                📘
              </div>
              <h4 className="font-bold text-lg">{staff.name}</h4>
              <p className="text-gray-600">{staff.role}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  </section>
</Reveal>



      {/* ================= LIBRARY CONTACT ================= */}
      <Reveal>
        <section className="px-4 sm:px-6 lg:px-20 mt-24 mb-24 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-[#EF4444] mb-4">
            Library Contact & Support
          </h3>
          {/* Divider */}
      <div className="flex items-center justify-center gap-4 mb-10">
        <span className="w-24 h-[2px] bg-[#008300]"></span>
        <span className="w-3 h-3 bg-[#EF4444] rounded-full"></span>
        <span className="w-24 h-[2px] bg-[#008300]"></span>
      </div>

          <p className="text-gray-700 mb-6">
            For library membership, book availability, or assistance, please
            contact the library office.
          </p>

          <div className="text-lg text-gray-800">
            <p>
              <span className="text-[#008300] font-semibold">Phone:</span>{" "}
              6263815507
            </p>
            <p>
              <span className="text-[#008300] font-semibold">Email:</span>{" "}
              library@yourschool.com
            </p>
          </div>
        </section>
      </Reveal>
    </>
  );
};

export default Library;
