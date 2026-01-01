import React from "react";
import bannerImg from '../../assets/images/homesection.jpg';
import Reveal from "../../components/Reveal";

const Images = () => {
  return (
    <div className="bg-white text-center py-12 px-4 relative">
    
      <div className="max-w-6xl mx-auto">
     <Reveal>   <img
        src= {bannerImg}
        alt="Students holding hands"
        className="w-screen h-auto object-cover"
      /></Reveal>
      </div>
    </div>
  );
};

export default Images;
