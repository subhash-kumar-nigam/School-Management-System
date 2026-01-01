import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";

const AddInfrastructure = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    image: null,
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
      payload.append("title", formData.title);
      if (formData.image) {
        payload.append("image", formData.image);
      }

      await axios.post(`${process.env.REACT_APP_BACKEND_URL}infrastructure`, payload);

      toast.success("✅ Infrastructure added successfully");

      // Reset
      setFormData({ title: "", image: null });
      setPreview(null);
      document.getElementById("image").value = null;

      // Navigate to listing page
      navigate("/infrastructure");
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to add Infrastructure");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid mt-5">
      <div className="mainheadig mx-4">
        <h4 className="text-white font-weight-bold">Add Infrastructure</h4>
      </div>

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="row mx-4">
          {/* Title */}
          <div className="col-sm-6 mt-4">
            <label className="adminlables" htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              className="form-control"
              value={formData.title}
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
            {loading ? "Adding..." : "Add Infrastructure"}
          </button>
        </div>
      </form>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default AddInfrastructure;
