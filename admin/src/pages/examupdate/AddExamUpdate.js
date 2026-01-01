import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addExamupdate } from "slice/examupdateSlice"; // lowercase 'u'
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddExamUpdate = () => {
  const [formData, setFormData] = useState({
    name: "",
    class: "",
    date: "",
    note: "",
  });

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.examupdate);
  const navigate = useNavigate();

  // input change handle
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // form submit handle
  const handleSubmit = (e) => {
    e.preventDefault();

    // form validation
    if (!formData.name || !formData.class || !formData.date) {
      toast.error("Please fill all required fields!");
      return;
    }

    dispatch(addExamupdate(formData));
    toast.success("Exam update added successfully!");
    navigate("/examupdates/list");
  };

  return (
    <div className="container-fluid mt-5">
      <div className="mainheadig mx-4">
        <h4 className="text-white font-weight-bold">Add Exam Update</h4>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="row mx-4">
          <div className="col-sm-12 mt-3">
            <label htmlFor="name">Exam Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-sm-12 mt-3">
            <label htmlFor="class">Class</label>
            <input
              type="text"
              id="class"
              name="class"
              value={formData.class}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-sm-12 mt-3">
            <label htmlFor="date">Exam Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-sm-12 mt-3">
            <label htmlFor="note">Note (optional)</label>
            <textarea
              id="note"
              name="note"
              value={formData.note}
              className="form-control"
              rows="3"
              onChange={handleChange}
              placeholder="Enter any note or remark..."
            />
          </div>
        </div>

        <div className="mt-4 text-right mx-4">
          <button className="btn btn-lg addbtn" disabled={loading}>
            Add Exam Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddExamUpdate;
 