import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";

const AddTopStudent = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    image: null,
    name: "",
    studentClass: "",
    percentage: "",
    section: "",
  });
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, type, value, files } = e.target;
    if (type === "file") {
      const file = files[0];
      setFormData((prev) => ({ ...prev, [name]: file }));
      setPreview(file ? URL.createObjectURL(file) : null);
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      const payload = new FormData();
      payload.append("name", formData.name);
      payload.append("studentClass", formData.studentClass);
      payload.append("percentage", formData.percentage);
      payload.append("section", formData.section);
      if (formData.image) {
        payload.append("image", formData.image);
      }

      await axios.post(`${process.env.REACT_APP_BACKEND_URL}topstudent`, payload);

      toast.success("✅ Top Student added successfully");

      // Reset
      setFormData({ image: null, name: "", studentClass: "", percentage: "", section: "" });
      setPreview(null);
      document.getElementById("image").value = null;

      // Go to listing page
      navigate("/topstudent");
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to add Top Student");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid mt-5">
      <div className="mainheadig mx-4">
        <h4 className="text-white font-weight-bold">Add Top Student</h4>
      </div>

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="row mx-4">
          {/* Name */}
          <div className="col-sm-6 mt-4">
            <label className="adminlables" htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Class */}
          <div className="col-sm-6 mt-4">
            <label className="adminlables" htmlFor="studentClass">Class</label>
            <input
              type="text"
              id="studentClass"
              name="studentClass"
              className="form-control"
              value={formData.studentClass}
              onChange={handleChange}
              required
            />
          </div>

          {/* Section */}
          <div className="col-sm-6 mt-4">
            <label className="adminlables" htmlFor="section">Section</label>
            <input
              type="text"
              id="section"
              name="section"
              className="form-control"
              value={formData.section}
              onChange={handleChange}
              required
            />
          </div>

          {/* Percentage */}
          <div className="col-sm-6 mt-4">
            <label className="adminlables" htmlFor="percentage">Percentage</label>
            <input
              type="number"
              step="0.01"
              id="percentage"
              name="percentage"
              className="form-control"
              value={formData.percentage}
              onChange={handleChange}
              required
            />
          </div>

          {/* Image */}
          <div className="col-sm-6 mt-4">
            <label className="adminlables" htmlFor="image">Image</label>
            <input
              type="file"
              id="image"
              name="image"
              className="form-control filebg"
              accept="image/*"
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* Preview */}
        {preview && (
          <div className="mx-4 mt-3">
            <p className="text-white">Preview:</p>
            <img src={preview} alt="preview" width={150} className="rounded" />
          </div>
        )}

        {/* Submit */}
        <div className="mt-5 text-right mx-4">
          <button className="btn btn-lg addbtn" type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add Top Student"}
          </button>
        </div>
      </form>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default AddTopStudent;
