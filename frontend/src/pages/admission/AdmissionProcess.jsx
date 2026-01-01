import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import InfoSection from "../home/InfoSection";
import admission from "../../assets/images/admission.jpg";
import Reveal from "../../components/Reveal";

const AccordionItem = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-[#008300] rounded-md shadow-md my-4">
      <div
        className="flex justify-between items-center cursor-pointer p-4 bg-white"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Reveal>
          {" "}
          <h3 className="text-lg font-semibold text-[#008300]">{title}</h3>
        </Reveal>
        <span className="text-[#008300]">
          {isOpen ? <FaChevronUp /> : <FaChevronDown />}
        </span>
      </div>
      {isOpen && <div className="p-4 text-gray-700 text-sm">{children}</div>}
    </div>
  );
};

const AdmissionProcess = () => {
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
              Admission Process
              <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
            </h2>
          </Reveal>
        </div>

        {/* ========= BANNER ========= */}
        <Reveal>
          <img
            src={admission}
            alt="School Banner"
            className="w-full h-[680px] object-cover"
          />
        </Reveal>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-8 ">
        <Reveal>
          {" "}
          <h2
            className="text-center text-3xl md:text-4xl font-extrabold
bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text
mb-10 tracking-wide"
          >
            Our Admission Process
            <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
          </h2>
        </Reveal>

        {/* Accordion 1: Online Process */}
        <AccordionItem title="Online Process">
          <Reveal>
            {" "}
            <p className="mb-4">01. Complete the online application form.</p>
          </Reveal>
          <Reveal>
            {" "}
            <p className="mb-2">
              02. The following documents must be uploaded:
            </p>
          </Reveal>
          <ul className="list-disc ml-6 space-y-1">
            <Reveal>
              {" "}
              <li>Student’s Birth Certificate</li>
            </Reveal>
            <Reveal>
              {" "}
              <li>Student’s Aadhaar Card</li>
            </Reveal>
            <Reveal>
              {" "}
              <li>
                School Leaving Certificate (can be submitted later if not
                available)
              </li>
            </Reveal>
            <Reveal>
              {" "}
              <li>UDISE Number from current school (Std 2 onwards)</li>
            </Reveal>
            <Reveal>
              {" "}
              <li>Previous/current class Report Card (Std 2 onwards)</li>
            </Reveal>
            <Reveal>
              {" "}
              <li>
                Address proof (any one): Ration Card, Electricity Bill,
                Passport, Aadhaar Card
              </li>
            </Reveal>
            <Reveal>
              {" "}
              <li>Aadhaar card of any one parent/guardian</li>
            </Reveal>
            <Reveal>
              {" "}
              <li>PAN Card of any one parent/guardian</li>
            </Reveal>
            <Reveal>
              {" "}
              <li>Passport size photograph</li>
            </Reveal>
            <Reveal>
              {" "}
              <li>Caste Certificate (if applicable)</li>
            </Reveal>
          </ul>
          <Reveal>
            {" "}
            <p className="mt-4">
              03. After submitting the form, if a seat is available, you’ll
              receive a payment link for the first term fee.
            </p>
          </Reveal>
        </AccordionItem>

        {/* Accordion 2: Visiting The School */}
        <AccordionItem title="Visiting The School">
          <Reveal>
            <p className="mb-4">
              01 Complete the application form either online or collect the form
              from the school..
            </p>
          </Reveal>
          <Reveal>
            {" "}
            <p className="mb-2">
              02. The following documents must be uploaded:
            </p>
          </Reveal>
          <ul className="list-disc ml-6 space-y-1">
            <Reveal>
              {" "}
              <li>Student’s Birth Certificate</li>
            </Reveal>
            <Reveal>
              {" "}
              <li>Student’s Aadhaar Card</li>
            </Reveal>
            <Reveal>
              {" "}
              <li>
                School Leaving Certificate (can be submitted later if not
                available)
              </li>
            </Reveal>
            <Reveal>
              {" "}
              <li>UDISE Number from current school (Std 2 onwards)</li>
            </Reveal>
            <Reveal>
              {" "}
              <li>Previous/current class Report Card (Std 2 onwards)</li>
            </Reveal>
            <Reveal>
              {" "}
              <li>
                Address proof (any one): Ration Card, Electricity Bill,
                Passport, Aadhaar Card
              </li>
            </Reveal>
            <Reveal>
              {" "}
              <li>Aadhaar card of any one parent/guardian</li>
            </Reveal>
            <Reveal>
              {" "}
              <li>PAN Card of any one parent/guardian</li>
            </Reveal>
            <Reveal>
              {" "}
              <li>Passport size photograph</li>
            </Reveal>
            <Reveal>
              {" "}
              <li>Caste Certificate (if applicable)</li>
            </Reveal>
          </ul>
        </AccordionItem>
      </div>
      {/* <DocumentAccordion/> */}

      <InfoSection />
      <div className="w-full flex justify-center px-4 py-10">
        <div className="max-w-4xl text-center">
          <Reveal>
            {" "}
            <p className="text-xl text-gray-700 font-medium mb-4">
              Other things that we care at{" "}
              <strong className="text-[#1a237e]">International</strong>
            </p>
          </Reveal>

          <Reveal>
            {" "}
            <p className="text-2xl md:text-3xl font-bold text-[#1a237e] mb-4">
              <span className="inline-block mr-6">
                We Don’t Take <strong>Interviews</strong>
              </span>
              <span className="inline-block">
                We Don’t Take <strong>Donations</strong>
              </span>
            </p>
          </Reveal>

          <Reveal>
            {" "}
            <p className="text-lg md:text-xl text-gray-800 mb-3">
              Because we believe that your child is our responsibility
            </p>
          </Reveal>

          <Reveal>
            {" "}
            <p className="text-2xl md:text-3xl font-bold">
              <span className="text-[#1a237e]">We Groom,</span>{" "}
              <span className="text-[#EF4444]">We Nurture</span>
            </p>
          </Reveal>
        </div>
      </div>
      {/* <QuickLinks/> */}
    </>
  );
};

export default AdmissionProcess;
