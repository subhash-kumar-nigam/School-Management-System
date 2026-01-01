import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addHoliday } from "slice/holidaySlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddHoliday = () => {
  const [formData, setFormData] = useState({
    title: "",
    duration: "",
    teacher: "",
    student: ""
  });

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.holiday);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addHoliday(formData));
    toast.success("Holiday added successfully!");
    navigate("/holidays/list");
  };

  return (
    <div className="container-fluid mt-5">
      <div className='mainheadig mx-4'>
        <h4 className='text-white font-weight-bold'>Add Holidays</h4>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="row mx-4">
          <div className="col-sm-12 mt-3">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-sm-12 mt-3">
            <label htmlFor="duration">Duration</label>
            <input
              type="text"
              id="duration"
              name="duration"
              value={formData.duration}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-sm-12 mt-3">
            <label htmlFor="teacher">Teacher</label>
            <input
              type="text"
              id="teacher"
              name="teacher"
              value={formData.teacher}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-sm-12 mt-3">
            <label htmlFor="student">Student</label>
            <input
              type="text"
              id="student"
              name="student"
              value={formData.student}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="mt-4 text-right mx-4">
          <button className="btn btn-lg addbtn" disabled={loading}>Add Holiday</button>
        </div>
      </form>
    </div>
  );
};

export default AddHoliday;
