import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addAcademicSection } from "slice/academicSectionSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddAcademicSection = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.academicSection);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.description) {
      toast.error("All fields are required!");
      return;
    }

    dispatch(addAcademicSection(formData));
    toast.success("Academic Section added successfully!");
    navigate("/academic-section/list");
  };

  return (
    <div className="container-fluid mt-5">
      <div className="mainheadig mx-4">
        <h4 className="text-white font-weight-bold">
          Add Academic Section
        </h4>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="row mx-4">
          <div className="col-sm-12 mt-3">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              name="title"
              type="text"
              className="form-control"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-sm-12 mt-3">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              rows="4"
              className="form-control"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="mt-4 text-right mx-4">
          <button className="btn btn-lg addbtn" disabled={loading}>
            Add Section
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddAcademicSection;
