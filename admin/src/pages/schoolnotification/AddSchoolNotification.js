import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addSchoolNotification } from "slice/schoolNotificationSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddSchoolNotification = () => {
  const [formData, setFormData] = useState({
    heading: "",
    title: "",
    date: "",
  });

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.schoolNotification);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.heading || !formData.title || !formData.date) {
      toast.error("Please fill all required fields!");
      return;
    }
    dispatch(addSchoolNotification(formData));
    toast.success("School notification added successfully!");
    navigate("/schoolnotifications/list");
  };

  return (
    <div className="container mt-5">
      <div className="mainheadig mx-4">
        <h4 className="text-white font-weight-bold">Add School Notification</h4>
      </div>
      <form onSubmit={handleSubmit}>
        <input type="text" name="heading" value={formData.heading} placeholder="Heading" onChange={handleChange} className="form-control mt-2" />
        <input type="text" name="title" value={formData.title} placeholder="Title" onChange={handleChange} className="form-control mt-2" />
        <input type="date" name="date" value={formData.date} onChange={handleChange} className="form-control mt-2" />
        <button className="btn btn-danger mt-3" disabled={loading}>Add Notification</button>
      </form>
    </div>
  );
};

export default AddSchoolNotification;
