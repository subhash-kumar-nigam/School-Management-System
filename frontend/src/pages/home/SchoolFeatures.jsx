import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

import {
  Briefcase,
  IdCard,
  BarChart3,
  Users,
  Sun,
  CalendarDays,
} from "lucide-react";
import Reveal from "../../components/Reveal";
// import ParallaxBG from "../../assets/images/parallex1.webp";

const features = [
  {
    title: "OUR AIM",
    icon: <Briefcase className="text-white w-6 h-6" />,
    desc: "The school aims at building students of competence, conscience, compassion and commitment...",
  },
  {
    title: "OUR MISSION",
    icon: <IdCard className="text-white w-6 h-6" />,
    desc: "Our Mission is to provide a comprehensive environment that stimulates multi-dimensional development...",
  },
  {
    title: "OUR VISION",
    icon: <BarChart3 className="text-white w-6 h-6" />,
    desc: "Our vision is to empower students to acquire, demonstrate, articulate and value knowledge and skills...",
  },
  {
    title: "CBSE MANDATE",
    icon: <Users className="text-white w-6 h-6" />,
    desc: "Children exemplify hopes, dreams for the future and just like the skilled hands of potter school molds the child...",
  },
  {
    title: "PHYSICAL TRAINING",
    icon: <Sun className="text-white w-6 h-6" />,
    desc: "Students have facilities to take part in various physical training courses like P.T., Karate, Skating etc...",
  },
  {
    title: "CONVEYANCE",
    icon: <CalendarDays className="text-white w-6 h-6" />,
    desc: "The School has the best possible transport arrangements to pickup and drop all day scholar students...",
  },
  {
    title: "DIGITAL LEARNING",
    icon: <CalendarDays className="text-white w-6 h-6" />,
    desc: "Smart classrooms with interactive digital boards to enhance student learning experience...",
  },
  {
    title: "CULTURAL PROGRAMS",
    icon: <Users className="text-white w-6 h-6" />,
    desc: "We organize cultural fests, competitions and events to showcase student talent...",
  },
];

const SchoolFeatures = () => {
  return (
    <section
      className="bg-fixed bg-center bg-cover bg-no-repeat relative"
      //   style={{ backgroundImage: `url(${ParallaxBG})` }}
    >
      <div className="bg-green-100 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Reveal>
            <h2 className="text-center text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text mb-10 tracking-wide">
              What Makes Us Special
              <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
            </h2>
          </Reveal>

          {/* ✅ Swiper Carousel with Loop */}
          <Swiper
            effect={"coverflow"}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={"auto"}
            loop={true}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 200,
              modifier: 2.5,
            }}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            pagination={{
              el: ".custom-pagination",
              clickable: true,
            }}
            modules={[EffectCoverflow, Pagination, Autoplay]}
            className="w-full max-w-5xl"
          >
            {features.map((item, index) => (
              <SwiperSlide key={index} className="max-w-[350px]">
                <div
                  className="relative bg-gray-50 rounded-lg shadow-md p-6 text-center border border-[#EF4444] 
                             flex flex-col h-full transform transition-transform duration-300 hover:shadow-xl"
                >
                  {/* Title */}
                  <h3 className="text-lg font-semibold text-[#008300]  mb-3 uppercase">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm flex-grow text-justify mb-6">
                    {item.desc}
                  </p>

                  {/* ✅ Icon at the bottom inside card */}
                  <div className="mx-auto bg-[#EF4444] rounded-full p-4 shadow-md w-fit">
                    {item.icon}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* ✅ Custom Pagination (below cards) */}
          <div className="custom-pagination flex justify-center mt-6"></div>
        </div>
      </div>

      {/* ✅ Custom pagination style */}
      <style>
        {`
          .custom-pagination .swiper-pagination-bullet {
            background: #ccc;
            opacity: 1;
            width: 10px;
            height: 10px;
            margin: 0 6px;
            border-radius: 50%;
            transition: all 0.3s ease;
          }
          .custom-pagination .swiper-pagination-bullet-active {
            background: linear-gradient(to right, rgba(67, 189, 191, 1), #EF4444);
            transform: scale(1.2);
          }
        `}
      </style>
    </section>
  );
};

export default SchoolFeatures;
