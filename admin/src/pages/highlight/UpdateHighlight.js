import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const UpdateHighlight = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BACKEND_URL}highlight/${id}`)
      .then((res) => {
        setFormData(res.data);
      })
      .catch((err) => {
        console.error("Error fetching highlight:", err);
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
    updatedFormData.append("description", formData.description);
    if (formData.image instanceof File) {
      updatedFormData.append("image", formData.image);
    }

    axios
      .put(`${process.env.REACT_APP_BACKEND_URL}highlight/${id}`, updatedFormData)
      .then(() => {
        alert("Highlight updated successfully!");
        navigate("/highlight/list"); // redirect to highlight list page
      })
      .catch((err) => {
        console.error("Update failed:", err);
      });
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-md rounded-md">
      <h2 className="text-2xl font-bold mb-6">Update Highlight</h2>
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
          <label htmlFor="description" className="block mb-1 font-semibold">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            rows={4}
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
          {formData.image && !(formData.image instanceof File) && (
            <img
              src={`${process.env.REACT_APP_BACKEND}uploads/highlighted/${formData.image}`}
              alt="existing"
              width={120}
              className="mt-2 rounded"
            />
          )}
          {formData.image instanceof File && (
            <img
              src={URL.createObjectURL(formData.image)}
              alt="preview"
              width={120}
              className="mt-2 rounded"
            />
          )}
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          Update Highlight
        </button>
      </form>
    </div>
  );
};

export default UpdateHighlight;
