import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const UpdateEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    heading: "",
    event_date: "",
    image: "",
  });

  useEffect(() => {
    axios
      .get(`http://localhost:8000/api/events/${id}`)
      .then((res) => {
        setFormData(res.data);
      })
      .catch((err) => {
        console.error("Error fetching event:", err);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedFormData = new FormData();
    updatedFormData.append("title", formData.title);
    updatedFormData.append("heading", formData.heading);
    updatedFormData.append("event_date", formData.event_date);
    if (formData.image instanceof File) {
      updatedFormData.append("image", formData.image);
    }

    axios
      .put(`http://localhost:8000/api/events/${id}`, updatedFormData)
      .then(() => {
        alert("Event updated successfully!");
        navigate("/events/list");
      })
      .catch((err) => {
        console.error("Update failed:", err);
      });
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-md rounded-md">
      <h2 className="text-2xl font-bold mb-6">Update Event</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="mb-4">
          <label htmlFor="title" className="block mb-1 font-semibold">
            Title
          </label>
          <input
            id="title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="heading" className="block mb-1 font-semibold">
            Heading
          </label>
          <input
            id="heading"
            type="text"
            name="heading"
            value={formData.heading}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="event_date" className="block mb-1 font-semibold">
            Event Date
          </label>
          <input
            id="event_date"
            type="date"
            name="event_date"
            value={formData.event_date}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="image" className="block mb-1 font-semibold">
            Upload Image
          </label>
          <input
            id="image"
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="w-full"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          Update Event
        </button>
      </form>
    </div>
  );
};

export default UpdateEvent;
