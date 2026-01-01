import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const UpdateManagement = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    title: "",
    description: "",
    image: "",
  });
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BACKEND_URL}management/${id}`)
      .then((res) => {
        setFormData(res.data);
        setPreview(`${process.env.REACT_APP_BACKEND_URL}uploads/managements/${res.data.image}`);
      })
      .catch((err) => {
        console.error("Error fetching management member:", err);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      const file = files[0];
      setFormData({ ...formData, image: file });
      setPreview(file ? URL.createObjectURL(file) : null);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedFormData = new FormData();
    updatedFormData.append("name", formData.name);
    updatedFormData.append("title", formData.title);
    updatedFormData.append("description", formData.description);
    if (formData.image instanceof File) {
      updatedFormData.append("image", formData.image);
    }

    axios
      .put(`${process.env.REACT_APP_BACKEND_URL}management/${id}`, updatedFormData)
      .then(() => {
        alert("Management member updated successfully!");
        navigate("/management/list");
      })
      .catch((err) => {
        console.error("Update failed:", err);
      });
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-md rounded-md">
      <h2 className="text-2xl font-bold mb-6">Update Management Member</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="mb-4">
          <label htmlFor="name" className="block mb-1 font-semibold">Name</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="title" className="block mb-1 font-semibold">Title</label>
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
          <label htmlFor="description" className="block mb-1 font-semibold">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            rows={5}
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="image" className="block mb-1 font-semibold">Upload Image</label>
          <input
            id="image"
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="w-full"
          />
        </div>

        {preview && (
          <div className="mb-4">
            <p className="mb-1 font-semibold">Preview:</p>
            <img src={preview} alt="preview" className="w-32 h-32 object-cover rounded" />
          </div>
        )}

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          Update Member
        </button>
      </form>
    </div>
  );
};

export default UpdateManagement;
