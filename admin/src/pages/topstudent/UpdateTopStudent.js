import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getOneTopStudent, updateTopStudent } from "slice/topStudentSlice";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const UpdateTopStudent = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { data, loading } = useSelector((state) => state.topStudent);

  const [formData, setFormData] = useState({
    name: "",
    studentClass: "",
    section: "",
    percentage: "",
    image: null,
    existingImage: "",
  });

  // Fetch selected student
  useEffect(() => {
    dispatch(getOneTopStudent(id));
  }, [dispatch, id]);

  // Fill form when data arrives
  useEffect(() => {
    if (data) {
      setFormData({
        name: data.name || "",
        studentClass: data.studentClass || "",
        section: data.section || "",
        percentage: data.percentage || "",
        image: null,
        existingImage: data.image
          ? `${process.env.REACT_APP_BACKEND}uploads/topstudent/${data.image}`
          : "",
      });
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, type, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formPayload = new FormData();
    formPayload.append("name", formData.name);
    formPayload.append("studentClass", formData.studentClass);
    formPayload.append("section", formData.section);
    formPayload.append("percentage", formData.percentage);
    if (formData.image) {
      formPayload.append("image", formData.image);
    }

    try {
      await dispatch(updateTopStudent({ id, data: formPayload })).unwrap();
      toast.success("✅ Top Student updated successfully!");
      navigate("/topstudent");
    } catch (err) {
      toast.error("❌ Failed to update Top Student");
    }
  };

  return (
    <div className="container card my-5">
      <h4 className="text-center mb-4">Update Top Student</h4>
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mt-2">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              name="name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mt-2">
            <label htmlFor="studentClass">Class</label>
            <input
              id="studentClass"
              type="text"
              name="studentClass"
              className="form-control"
              value={formData.studentClass}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mt-2">
            <label htmlFor="section">Section</label>
            <input
              id="section"
              type="text"
              name="section"
              className="form-control"
              value={formData.section}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mt-2">
            <label htmlFor="percentage">Percentage</label>
            <input
              id="percentage"
              type="number"
              step="0.01"
              name="percentage"
              className="form-control"
              value={formData.percentage}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mt-3">
            <label htmlFor="image">Update Image</label>
            <input
              id="image"
              type="file"
              name="image"
              className="form-control"
              accept="image/*"
              onChange={handleChange}
            />
            {formData.image ? (
              <img
                src={URL.createObjectURL(formData.image)}
                alt="Preview"
                className="mt-2"
                height="100"
              />
            ) : formData.existingImage ? (
              <img
                src={formData.existingImage}
                alt="Existing"
                className="mt-2"
                height="100"
              />
            ) : (
              <p className="mt-2">No Image</p>
            )}
          </div>
        </div>

        <div className="mt-4 text-end">
          <button
            className="btn btn-success"
            type="submit"
            disabled={loading}
          >
            Update Student
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateTopStudent;
