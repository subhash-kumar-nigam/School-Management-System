import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Reveal from "../../components/Reveal";

// image
import researchImg from "../../assets/images/school-research.webp";
import fitnessImg from "../../assets/images/school-physical-fitness.webp";
import exposureImg from "../../assets/images/school-exposure.webp";
import selfdisciplineImg from "../../assets/images/school-self-discipline.webp";
import hardworkImg from "../../assets/images/school-hardwork.webp";
import appliedscienceImg from "../../assets/images/school-applied-science.webp";
import reflectiveImg from "../../assets/images/school-reflective-thinking.webp";

const SharperPhilosophy = () => {
  const items = [
    { letter: "S", text: "Self-discipline" },
    { letter: "H", text: "Hard Work" },
    { letter: "A", text: "Applied Science" },
    { letter: "R", text: "Research" },
    { letter: "P", text: "Physical Fitness" },
    { letter: "E", text: "Exposure" },
    { letter: "R", text: "Reflective & thinking" },
  ];
  const itemss = [
    {
      heading: "Research",
      text: "Research emphasizes the importance of learning in depth and not just in width by inculcating reading and research habits.",
      img: researchImg,
    },
    {
      heading: "Physical Fitness",
      text: "Physical Fitness enhances a healthy body , mind  and increase growth",
      img: fitnessImg,
    },
    {
      heading: "Exposure",
      text: "Through experiential programs such as field trips  for life. and  responsibility",
      img: exposureImg,
    },
    {
      heading: "Self-discipline",
      text: "Developing self-discipline helps children take responsibility and grow  confidence.",
      img: selfdisciplineImg,
    },
    {
      heading: "Hard Work",
      text: "Hard work and perseverance are key elements of success and character building.",
      img: hardworkImg,
    },
    {
      heading: "Applied Science",
      text: "Applied science builds curiosity and problem-solving  through hands-on learning.",
      img: appliedscienceImg,
    },
    {
      heading: "Reflective Thinking",
      text: "Encourages children to think independently and reflect on their experiences.",
      img: reflectiveImg,
    },
  ];

  return (
    <>
      <div className="bg-green-100 py-8 px-4">
        <Reveal>
          <h2
            className="text-center text-3xl md:text-4xl font-extrabold 
bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
mb-10 tracking-wide"
          >
            Our Philosophy
            <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
          </h2>
        </Reveal>
        
        <div className="flex flex-wrap justify-center gap-10">
          {items.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center relative">
              {/* Letter */}
              <Reveal>
                {" "}
                <div className="text-6xl font-extrabold text-[#008300] mb-6">
                  {item.letter}
                </div>{" "}
              </Reveal>

              {/* underline/connector */}
              <Reveal>
                {" "}
                <div className="w-[2px] h-6 bg-[#EF4444] mb-[-1px]" />{" "}
              </Reveal>

              {/* Box */}
              <Reveal>
                {" "}
                <div
                  className="relative bg-white text-[#1a237e] rounded-xl px-6 py-3 
                         border-l-4 border-r-4 border-[#EF4444]
                         shadow-md transition-transform duration-300 
                         hover:scale-105 hover:shadow-xl text-center max-w-[220px]"
                >
                  {item.text}
                </div>{" "}
              </Reveal>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-green-100  py-8 px-4">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          spaceBetween={30}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-20 mySwiper" // 👈 bottom padding add kiya
        >
          {itemss.map((item, idx) => (
            <SwiperSlide key={idx}>
              <div className="bg-white text-white rounded-2xl shadow-lg p-6 flex flex-col items-center h-full">
                <Reveal>
                  <h3 className="text-lg font-bold mb-3 text-center text-[#EF4444]">
                    {item.heading}
                  </h3>
                </Reveal>
                <Reveal>
                  <p className="text-sm text-black text-center mb-4">
                    {item.text}
                  </p>
                </Reveal>
                <Reveal>
                  <img
                    src={item.img}
                    alt={item.heading}
                    className="w-full h-56 object-cover object-center rounded-xl"
                  />
                </Reveal>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default SharperPhilosophy;
