// src/pages/news/NewsDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Reveal from "../../components/Reveal";

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || "http://localhost:8000/api/v1/";

const NewsDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [newsItem, setNewsItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNewsItem = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}news/${id}`);
        setNewsItem(res.data.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch news details");
      } finally {
        setLoading(false);
      }
    };
    fetchNewsItem();
  }, [id]);

  if (loading) return <p className="text-center text-gray-500 mt-10">Loading news...</p>;
  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;
  if (!newsItem) return <p className="text-center text-red-500 mt-10">News not found!</p>;

  return (
    <>
     <div className="bg-green-100 pb-2 pt-12">
        <Reveal>
          <h2
            className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold 
            bg-gradient-to-r from-[#EF4444] to-red-600 text-transparent bg-clip-text 
            mb-10 tracking-wide pt-20"
          >
         News Details
            <div className="mx-auto mt-2 w-24 h-1 bg-[#EF4444] rounded-full"></div>
          </h2>
        </Reveal>
      </div>

    <section className="bg-gray-50 py-16 px-6 md:px-20">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-5 inline-block px-4 py-2 bg-[#EF4444] text-white font-semibold rounded hover:bg-red-700 transition"
      >
        &larr; Back
      </button>

      {/* News Content */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <img
          src={`${process.env.REACT_APP_BACKEND_URL_REL}news/${newsItem.image}`}
          alt={newsItem.title}
          className="w-full h-96 object-cover"
        />
        <div className="p-8">
          <h1 className="text-3xl font-bold text-[#008300] mb-3">{newsItem.title}</h1>
          <p className="text-[#EF4444] font-bold mb-3">Published: {newsItem.publishedDate} • News Dept</p>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line text-justify">{newsItem.content}</p>
        </div>
      </div>
    </section>
    </>
  );
};

export default NewsDetail;
