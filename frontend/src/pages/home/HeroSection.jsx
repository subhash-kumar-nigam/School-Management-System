import React from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden font-serif">
      {/* ===== Background Video ===== */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
        src="/Images/homesection.mp4"
        autoPlay
        loop
        muted
        playsInline
        controls={false}
      />

      {/* ===== Dark Overlay for readability ===== */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* ===== Buttons fixed at bottom ===== */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col sm:flex-row gap-6 justify-center items-center">
        <Link
          to="/contact"
          className="bg-[#EF4444] hover:bg-red-600 text-white px-6 py-2 rounded-full text-lg font-semibold shadow-lg transition transform hover:scale-110"
        >
          Contact Us
        </Link>
        <Link
          to="/admission"
          className="bg-white/80 text-[#EF4444] hover:bg-white px-6 py-2 rounded-full text-lg font-semibold shadow-lg transition transform hover:scale-110"
        >
          Admission Info
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
