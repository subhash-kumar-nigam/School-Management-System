import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addAcademicCalendar } from "slice/academicCalendarSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddAcademicCalendar = () => {
  const [formData, setFormData] = useState({
    month: "",
    title1: "",
    title2: "",
    title3: "",
  });

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.academicCalendar);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.month) {
      toast.error("Month is required!");
      return;
    }

    dispatch(addAcademicCalendar(formData));
    toast.success("Academic Calendar added successfully!");
    navigate("/academic-calendar/list");
  };

  return (
    <div className="container-fluid mt-5">
      <div className="mainheadig mx-4">
        <h4 className="text-white font-weight-bold">
          Add Academic Calendar
        </h4>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="row mx-4">

          {/* Month */}
          <div className="col-sm-12 mt-3">
            <label htmlFor="month">Month</label>
            <input
              type="text"
              id="month"
              name="month"
              value={formData.month}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          {/* Title 1 */}
          <div className="col-sm-12 mt-3">
            <label htmlFor="title1">Title 1</label>
            <input
              type="text"
              id="title1"
              name="title1"
              value={formData.title1}
              className="form-control"
              onChange={handleChange}
            />
          </div>

          {/* Title 2 */}
          <div className="col-sm-12 mt-3">
            <label htmlFor="title2">Title 2</label>
            <input
              type="text"
              id="title2"
              name="title2"
              value={formData.title2}
              className="form-control"
              onChange={handleChange}
            />
          </div>

          {/* Title 3 */}
          <div className="col-sm-12 mt-3">
            <label htmlFor="title3">Title 3</label>
            <input
              type="text"
              id="title3"
              name="title3"
              value={formData.title3}
              className="form-control"
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="mt-4 text-right mx-4">
          <button className="btn btn-lg addbtn" disabled={loading}>
            Add Calendar
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddAcademicCalendar;
