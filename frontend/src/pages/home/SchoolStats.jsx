import React from "react";

const SchoolStats = () => {
  const stats = [
    { id: 1, title: "Years of Experience", value: "25+" },
    { id: 2, title: "Total Students", value: "1200+" },
    { id: 3, title: "Management & Staff", value: "60+" },
    { id: 4, title: "Total Buses", value: "10" },
  ];

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Page Heading */}
        <h2
          className="text-center text-3xl md:text-4xl font-extrabold 
bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
mb-10 tracking-wide"
        >
          Our School at a Glance
          <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
        </h2>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 ">
          {stats.map((item) => (
            <div
              key={item.id}
              className="border border-green-100 bg-blue-50 hover:bg-blue-100 p-6 rounded-xl shadow-lg flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300"
            >
              <h3 className="text-3xl font-bold text-[#008300] mb-2">
                {item.value}
              </h3>
              <p className="text-gray-700 text-center">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SchoolStats;
