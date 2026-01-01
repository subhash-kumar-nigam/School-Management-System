import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTimeTable } from "slice/timetableSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddTimeTable = () => {
  const [formData, setFormData] = useState({
    class_name: "",
    section: "",
    total_students: "",
    class_teacher: "",
    room_number: "",
    academic_year: "",
    total_periods: "",
    period_duration: "",
    all_subjects: "",
    lab_list: "",
    is_active: true,
  });

  const [imageFile, setImageFile] = useState(null);

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.timetable);
  const navigate = useNavigate();

  /* ================= CHANGE HANDLER ================= */
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "file") {
      setImageFile(files[0]);
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = (e) => {
    e.preventDefault();

    const fd = new FormData();
    Object.entries(formData).forEach(([key, val]) => fd.append(key, val));
    if (imageFile) fd.append("timetable_image", imageFile);

    dispatch(addTimeTable(fd));
    toast.success("Timetable added successfully!");
    navigate("/timetable/list");
  };

  return (
    <div className="container-fluid mt-5">
      <div className="mainheadig mx-4">
        <h4 className="text-white font-weight-bold">Add Time Table</h4>
      </div>

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="row mx-4">

          <div className="col-md-6 mt-3">
            <label htmlFor="class_name">Class Name</label>
            <input
              id="class_name"
              type="text"
              name="class_name"
              value={formData.class_name}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mt-3">
            <label htmlFor="section">Section</label>
            <input
              id="section"
              type="text"
              name="section"
              value={formData.section}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mt-3">
            <label htmlFor="total_students">Total Students</label>
            <input
              id="total_students"
              type="number"
              name="total_students"
              value={formData.total_students}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mt-3">
            <label htmlFor="class_teacher">Class Teacher</label>
            <input
              id="class_teacher"
              type="text"
              name="class_teacher"
              value={formData.class_teacher}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mt-3">
            <label htmlFor="room_number">Room Number</label>
            <input
              id="room_number"
              type="text"
              name="room_number"
              value={formData.room_number}
              className="form-control"
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mt-3">
            <label htmlFor="academic_year">Academic Year</label>
            <input
              id="academic_year"
              type="text"
              name="academic_year"
              value={formData.academic_year}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mt-3">
            <label htmlFor="total_periods">Total Periods</label>
            <input
              id="total_periods"
              type="number"
              name="total_periods"
              value={formData.total_periods}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mt-3">
            <label htmlFor="period_duration">Period Duration (Minutes)</label>
            <input
              id="period_duration"
              type="number"
              name="period_duration"
              value={formData.period_duration}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-12 mt-3">
            <label htmlFor="all_subjects">All Subjects</label>
            <textarea
              id="all_subjects"
              name="all_subjects"
              value={formData.all_subjects}
              className="form-control"
              rows="3"
              onChange={handleChange}
            />
          </div>

          <div className="col-md-12 mt-3">
            <label htmlFor="lab_list">Lab List</label>
            <textarea
              id="lab_list"
              name="lab_list"
              value={formData.lab_list}
              className="form-control"
              rows="2"
              onChange={handleChange}
            />
          </div>

          <div className="col-md-12 mt-3">
            <label htmlFor="timetable_image">Timetable Image</label>
            <input
              id="timetable_image"
              type="file"
              name="timetable_image"
              accept="image/*"
              className="form-control"
              onChange={handleChange}
            />
          </div>

          <div className="col-md-12 mt-3">
            <input
              id="is_active"
              type="checkbox"
              name="is_active"
              checked={formData.is_active}
              onChange={handleChange}
            />
            <label htmlFor="is_active" className="ml-2">
              Active
            </label>
          </div>

        </div>

        <div className="mt-4 text-right mx-4">
          <button className="btn btn-lg addbtn" disabled={loading}>
            Add Time Table
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTimeTable;
