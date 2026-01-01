import React, { useEffect, useState } from "react";
import Reveal from "../../components/Reveal";
import axios from "axios";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [visibleImages, setVisibleImages] = useState(6); // start with 6
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await axios.get(
          `${process.env.REACT_APP_BACKEND_URL}gallery`
        );
        setImages(res.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load gallery images");
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  const handleToggleView = () => {
    if (visibleImages >= images.length) {
      // View Less: reset to 6
      setVisibleImages(6);
    } else {
      // View More: add 3 more images
      setVisibleImages((prev) => Math.min(prev + 3, images.length));
    }
  };

  return (
    <>
    <div className="bg-green-100 pb-2">

   
      <Reveal>
        <h2
            className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold 
            bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
            mb-10 tracking-wide pt-30"
          >
            Gallery
            <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
          </h2>
      </Reveal>

      
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-8">
  <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans text-justify">
    Explore the vibrant <span className="text-[#EF4444] font-semibold">school gallery</span> showcasing the creativity, talent, and achievements of our students.  
    From <span className="text-[#EF4444] font-semibold">cultural events</span> and <span className="text-[#EF4444] font-semibold">annual functions</span> to <span className="text-[#EF4444] font-semibold">sports competitions</span> and <span className="text-[#EF4444] font-semibold">classroom activities</span>, every moment is captured beautifully.  
    Our gallery celebrates the <span className="text-[#EF4444] font-semibold">energy and enthusiasm</span> of school life and the <span className="text-[#EF4444] font-semibold">hard work</span> of our students and teachers.  
    Each photograph tells a story of <span className="text-[#EF4444] font-semibold">learning, collaboration</span>, and <span className="text-[#EF4444] font-semibold">joyful experiences</span>.  
    Dive in to relive these cherished memories and get inspired by the <span className="text-[#EF4444] font-semibold">dynamic spirit</span> of our school community.
  </p>
</div>

      <section className="bg-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {loading && <p className="text-center text-gray-500">Loading images…</p>}
          {error && <p className="text-center text-red-500">{error}</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {images.slice(0, visibleImages).map((image, index) => (
              <Reveal key={index}>
                <div className="rounded overflow-hidden shadow-md hover:shadow-xl transition duration-300 bg-white">
                  <img
                    src={`${process.env.REACT_APP_BACKEND}gallery/${image.image}`}
                    alt={image.title || `Gallery item ${index + 1}`}
                    loading="lazy"
                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                  />
                  {image.title && (
                    <p className="text-center text-gray-700 mt-2">
                      {image.name}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          {/* Button toggles between View More / View Less */}
          {images.length > 6 && (
            <div className="text-center mt-10">
              <Reveal>
                <button
                  onClick={handleToggleView}
                  className="px-6 py-3 bg-[#EF4444] text-white text-lg font-semibold rounded-full hover:bg-red-600 transition duration-300"
                >
                  {visibleImages >= images.length ? "View Less" : "View More"}
                </button>
              </Reveal>
            </div>
          )}

          {!loading && !images.length && !error && (
            <p className="text-center text-red-500 mt-4">No Images Found!</p>
          )}
        </div>
      </section>
    </>
  );
};

export default Gallery;
