import React from "react";
import Reveal from "../../components/Reveal";

// import images
import PR1 from "../../assets/images/PR1.webp";
import PR2 from "../../assets/images/PR2.webp";
import PR3 from "../../assets/images/PR3.webp";
import PR4 from "../../assets/images/PR4.webp";

// 👇 अपनी parallax background image इम्पोर्ट करें
// import ParallaxBG from "../../assets/images/school-parallex6.avif";

const programs = [
  {
    title: "Symphonics",
    image: PR1,
    description:
      "An in-house phonics program for students from Pre-school to Std. V that aims to develop a strong foundation in the English language.",
  },
  {
    title: "Remedial Learning",
    image: PR2,
    description:
      "As every child learns at their own pace, International Innovation Center provides resources that aid school teachers in providing additional support for students.",
  },
  {
    title: "Spell The Beans",
    image: PR3,
    description:
      "International Innovation Center introduces the 'Spell the Beans’ programme, which incorporates fun & engaging activities into the curriculum to help retain spellings.",
  },
  {
    title: "Theatre In Education",
    image: PR4,
    description:
      "Taking a step beyond academics, International Innovation Center introduces a Theatre in Education program that integrates interactive theatre practices and drama activities.",
  },
];

const ProgramsSection = () => {
  return (
    <div
      className="bg-fixed bg-center bg-cover bg-no-repeat"
      //   style={{ backgroundImage: `url(${ParallaxBG})` }}
    >
      <div className="bg-green-100">
        <div className="py-12 px-4 max-w-7xl mx-auto">
          <Reveal>
            <h2
              className="text-center text-3xl sm:text-4xl md:text-5xl font-extrabold 
bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
mb-10 mt-10 tracking-wide font-serif"
            >
              A Glimpse into a Student’s Journey at School
              <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((item, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-md overflow-hidden flex flex-col h-full
                           border-b-4 border-[#EF4444]
                           transform transition-transform duration-300 hover:scale-105 hover:shadow-xl"
              >
                <Reveal>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-60 object-cover"
                  />
                </Reveal>
                <div className="p-4 flex flex-col flex-grow">
                  <Reveal>
                    <h3 className="text-xl font-semibold text-[#008300] mb-2">
                      {item.title}
                    </h3>
                  </Reveal>

                  <div className="relative overflow-hidden">
                    <Reveal>
                      <div className="absolute inset-0 bg-[#EF4444] translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-b-2xl z-0"></div>
                    </Reveal>

                    <Reveal>
                      <p className="text-justify relative z-10 text-gray-700 text-sm flex-grow group-hover:text-white transition-colors duration-300 px-1">
                        {item.description}
                      </p>
                    </Reveal>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramsSection;
