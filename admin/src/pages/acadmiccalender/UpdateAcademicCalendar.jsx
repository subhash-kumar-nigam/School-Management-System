import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getOneAcademicCalendar,
  updateAcademicCalendar,
} from "slice/academicCalendarSlice";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";

const UpdateAcademicCalendar = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { data, loading } = useSelector((state) => state.academicCalendar);

  const [formData, setFormData] = useState({
    month: "",
    title1: "",
    title2: "",
    title3: "",
  });

  useEffect(() => {
    dispatch(getOneAcademicCalendar(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (data) setFormData(data);
  }, [data]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(updateAcademicCalendar({ id, data: formData }));
    toast.success("Academic Calendar updated!");
    navigate("/academic-calendar/list");
  };

  return (
    <div className="container card my-5">
      <form onSubmit={handleSubmit}>
        {["month", "title1", "title2", "title3"].map((f) => (
          <div key={f} className="mt-2">
            <label>{f}</label>
            <input
              className="form-control"
              value={formData[f] || ""}
              onChange={(e) =>
                setFormData({ ...formData, [f]: e.target.value })
              }
            />
          </div>
        ))}

        <div className="mt-3 text-right">
          <button className="btn btn-success" disabled={loading}>
            Update Calendar
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateAcademicCalendar;
