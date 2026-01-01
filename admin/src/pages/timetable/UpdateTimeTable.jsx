import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getOneTimeTable, updateTimeTable } from "slice/timetableSlice";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";

const UpdateTimeTable = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, data } = useSelector((state) => state.timetable);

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

  // ✅ Fetch timetable by ID
  useEffect(() => {
    dispatch(getOneTimeTable(id));
  }, [dispatch, id]);

  // ✅ Fill form after API response
  useEffect(() => {
    if (data && Object.keys(data).length > 0) {
      setFormData({
        class_name: data.class_name || "",
        section: data.section || "",
        total_students: data.total_students || "",
        class_teacher: data.class_teacher || "",
        room_number: data.room_number || "",
        academic_year: data.academic_year || "",
        total_periods: data.total_periods || "",
        period_duration: data.period_duration || "",
        all_subjects: data.all_subjects || "",
        lab_list: data.lab_list || "",
        is_active: data.is_active ?? true,
      });
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(updateTimeTable({ id, data: formData }));
      toast.success("TimeTable updated successfully!");
      navigate("/timetable/list");
    } catch (error) {
      console.error("Error updating timetable:", error);
      toast.error("Failed to update timetable");
    }
  };

  return (
    <div className="container card my-5">
      <form onSubmit={handleSubmit}>
        <div className="row">

          <div className="col-md-6 mt-2">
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

          <div className="col-md-6 mt-2">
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

          <div className="col-md-6 mt-2">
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

          <div className="col-md-6 mt-2">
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

          <div className="col-md-6 mt-2">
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

          <div className="col-md-6 mt-2">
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

          <div className="col-md-6 mt-2">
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

          <div className="col-md-6 mt-2">
            <label htmlFor="period_duration">
              Period Duration (Minutes)
            </label>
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

          <div className="col-md-12 mt-2">
            <label htmlFor="all_subjects">All Subjects</label>
            <textarea
              id="all_subjects"
              name="all_subjects"
              value={formData.all_subjects}
              className="form-control"
              onChange={handleChange}
            />
          </div>

          <div className="col-md-12 mt-2">
            <label htmlFor="lab_list">Lab List</label>
            <textarea
              id="lab_list"
              name="lab_list"
              value={formData.lab_list}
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

        <div className="mt-4 text-right">
          <button className="btn btn-success" disabled={loading}>
            Update TimeTable
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateTimeTable;
