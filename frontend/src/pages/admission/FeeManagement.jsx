import React from "react";
import Reveal from "../../components/Reveal";
import qr from "../../assets/images/UPI.png"; 

const FeePayment = () => {
  return (
    <>
      {/* ====== Heading Section ====== */}
      <div className="bg-green-100 pb-2 pt-12">
        <Reveal>
          <h2
            className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold
          bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text
          mb-10 tracking-wide pt-20"
          >
            Fee Payment
            <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
          </h2>
        </Reveal>
      </div>

      {/* ====== Scan & Pay Section ====== */}
      <Reveal>
        <div className="flex flex-col items-center gap-6 py-10 px-4">
          <img
            src={qr}
            className="w-64 h-64 object-cover  rounded-xl shadow-xl"
            alt="QR Scanner"
          />
<h3 className="text-xl md:text-2xl font-extrabold 
text-transparent bg-clip-text bg-gradient-to-r from-[#EF4444] to-red-600
text-center tracking-wide  relative">

  Scan & Pay the Fees Easily

  <span className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-20 h-[3px] bg-[#EF4444] rounded-full"></span>
</h3>


          <p className="text-gray-600 text-center max-w-3xl">
            You can directly scan the QR code above using any UPI App and make
            your fee submission instantly.
          </p>
        </div>
      </Reveal>  

       {/* ====== Important Notes ====== */}
      <Reveal>
        <div className="max-w-5xl mx-auto p-6 rounded-xl  shadow-lg my-2">
          <h3 className="text-xl font-bold text-[#EF4444] mb-4">
            Important Payment Instructions:
          </h3>

          <ul className="list-disc space-y-3 ml-6 text-gray-700 text-lg">
            <li>Fee amount must be verified before making payment.</li>
            <li>
              After payment,{" "}
              <span className="font-semibold text-[#EF4444]">
                send payment screenshot
              </span>{" "}
              to school office number or WhatsApp (98989898989)
            </li>
            <li>Enter student name, class & admission number in message.</li>
            <li>Fees once paid are non-refundable.</li>
          </ul>
        </div>
      </Reveal>


      {/* ====== UPI Details ====== */}
    <Reveal>
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 my-10">

    {/* ===== UPI Section ===== */}
    <div className="bg-gray-100 rounded-xl shadow-lg p-8">
      <h3 className="text-2xl font-bold text-[#EF4444] mb-6">
        UPI Payment Details
      </h3>

      <ul className="space-y-3 text-gray-700 text-lg font-medium">
        <li>
          <strong>UPI ID:</strong> schoolpayment@upi
        </li>
        <li>
          <strong>Account Holder Name:</strong> International School Indore
        </li>
        <li>
          <strong>UPI Apps:</strong> PayTM, PhonePe, Google Pay
        </li>
      </ul>
    </div>

    {/* ===== Bank Section ===== */}
    <div className="bg-gray-100 rounded-xl shadow-lg p-8">
      <h3 className="text-2xl font-bold text-[#EF4444] mb-6">
        Bank Details
      </h3>

      <ul className="space-y-3 text-lg text-gray-700 font-medium">
        <li>
          <strong>Bank Name:</strong> State Bank Of India
        </li>
        <li>
          <strong>Account Number:</strong> 1234 5678 9000
        </li>
        <li>
          <strong>IFSC Code:</strong> SBIN0001234
        </li>
        <li>
          <strong>Branch:</strong> City Branch
        </li>
      </ul>
    </div>

  </div>
</Reveal>

     
    </>
  );
};

export default FeePayment;
