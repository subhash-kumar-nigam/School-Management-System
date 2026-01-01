import aboutVideo from "../../assets/images/about.mp4";
import About1 from "../../assets/images/about1.avif";
import Reveal from "../../components/Reveal";
import ProgramsSection from "./ProgramsSection";
import QuickLinks from "./QuickLinks";

const About = () => {
  return (
    <>
      <div>
        <div className="bg-green-100 pb-2">
          <Reveal>
            <h2
              className="text-center text-3xl sm:text-4xl md:text-5xl font-extrabold 
bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
mb-10 tracking-wide pt-30"
            >
              About Education Network
              <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
            </h2>
          </Reveal>
        </div>

        <Reveal>
          {" "}
          <Reveal>
            <video
              src={aboutVideo}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-[70vh] object-cover"
            />
          </Reveal>
        </Reveal>
        <section className="bg-green-100 py-20">
          <div className="container mx-auto px-6 text-center md:text-left">
            {/* Heading */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold  text-[#008300] md:text-left">
              Our Vision Towards Becoming The{" "}
              <span className="text-[#EF4444]">Best CBSE School</span>
              <br />
              <span className="text-[#EF4444]">In Madhya Pradesh</span>
            </h2>

            {/* Content */}
            <div className="mt-8 flex flex-col md:flex-row md:items-start gap-4 md:gap-6">
              {/* Vertical bar */}
              <div className="w-1 bg-[#EF4444] h-auto md:h-40 mx-auto md:mx-0"></div>
              {/* Paragraph */}
              <p className="text-dark-500 text-lg md:text-xl leading-relaxed md:pl-4">
                We aim to develop our students to be progressive, understanding
                and successful holistic beings, responsive to global challenges
                and also aware of ancient heritage. By providing them a lively
                and purposeful atmosphere, we strive to be the best CBSE school
                in Bhopal fostering the pursuit of excellence.
              </p>
            </div>
          </div>
        </section>
      </div>
      <div>
        {/* Text Container with smaller vertical spacing and padding */}
        <div className="max-w-5xl mx-auto px-6 py-8 space-y-4 text-lg leading-relaxed mt-8 text-justify">
          <Reveal>
            {" "}
            <p>
              <strong className="text-[#1a237e]">Established in 1995</strong>,
              by <strong className="text-[#EF4444]">International</strong>,
              International Education Network has, from the very beginning, been
              focused, driven and motivated by the traditional Indian values of{" "}
              <span className="text-[#EF4444]">honesty</span>,{" "}
              <span className="text-[#EF4444]">integrity</span> and{" "}
              <span className="text-[#EF4444]">service</span>. The father of our
              nation, <strong className="text-[#1a237e]">Mahatma Gandhi</strong>
              , being the very first President of the Anandilal International
              Trust stands testimony to this fact.{" "}
              <span className="text-[#EF4444]">
                (View the minutes of the first Trust meeting).
              </span>
            </p>
          </Reveal>

          <Reveal>
            {" "}
            <p>
              With over <strong className="text-[#1a237e]">35 years</strong> of
              experience within the educational space, International Education
              Network is now a network of{" "}
              <strong className="text-[#EF4444]">
                149 International International Schools
              </strong>{" "}
              and{" "}
              <strong className="text-[#EF4444]">
                127 International Partner Schools
              </strong>
              , with a combined annual student strength of more than{" "}
              <strong className="text-[#1a237e]">2,50,000</strong> and the
              support of <strong className="text-[#1a237e]">8,000</strong>{" "}
              dedicated and loyal staff members.
            </p>
          </Reveal>

          <Reveal>
            {" "}
            <p>
              Our constantly growing network of education institutions includes
              a wide spectrum of Pre-Primary schools under the name{" "}
              <strong className="text-[#EF4444]">International Prep</strong>,
              Primary and Secondary schools under the name{" "}
              <strong className="text-[#EF4444]">
                International International School
              </strong>
              , Partner Schools under the brand name{" "}
              <strong className="text-[#EF4444]">Podar Learn School</strong>,
              Colleges offering International Undergraduate and Graduate
              degrees, Part-Time courses and Teacher Training Institutes.
            </p>
          </Reveal>

          <Reveal>
            {" "}
            <p>
              Our <span className="text-[#1a237e]">scholastic record</span>,{" "}
              <span className="text-[#1a237e]">
                innovative learning methods
              </span>
              , and a strong commitment to delivering{" "}
              <span className="text-[#EF4444]">quality through integrity</span>{" "}
              have helped us scale new heights in the field of education.
            </p>
          </Reveal>

          <Reveal>
            {" "}
            <p>
              The aim of all our schools is not just to impart knowledge but to
              foster the growth of{" "}
              <strong className="text-[#EF4444]">responsible</strong>,{" "}
              <strong className="text-[#EF4444]">well-rounded</strong>, and{" "}
              <strong className="text-[#EF4444]">lifelong learners</strong> who
              can contribute positively to society.
            </p>
          </Reveal>

          <Reveal>
            {" "}
            <p>
              As a result,{" "}
              <strong className="text-[#1a237e]">International</strong> today is
              a <strong className="text-[#EF4444]">trusted name</strong> and an{" "}
              <strong className="text-[#EF4444]">acknowledged leader</strong> in
              the collective effort to shape the future of our children and the
              nation through its wide network of top schools in India.
            </p>
          </Reveal>

          <Reveal>
            {" "}
            <p>
              <strong className="text-[#1a237e]">We welcome you</strong> to join
              the{" "}
              <strong className="text-[#EF4444]">International family</strong>{" "}
              and to give your child the{" "}
              <strong className="text-[#EF4444]">best</strong> when it comes to
              an{" "}
              <strong className="text-[#1a237e]">
                integrated, holistic and empowering learning experience
              </strong>
              .
            </p>
          </Reveal>
        </div>

        {/* Full width image */}
        <Reveal>
          {" "}
          <img
            src={About1} // replace with your actual image path
            alt="School Banner"
            className="w-full h-auto object-cover"
          />
        </Reveal>
      </div>

      <ProgramsSection />
      <QuickLinks/>
    </>
  );
};

export default About;
