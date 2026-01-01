import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getOneExamupdate,
  updateExamupdate,
} from "slice/examupdateSlice";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";

const UpdateExamUpdate = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, data } = useSelector((state) => state.examupdate);

  const [formData, setFormData] = useState({
    name: "",
    class: "",
    date: "",
    note: "",
  });

  /* FETCH DATA */
  useEffect(() => {
    if (id) dispatch(getOneExamupdate(id));
  }, [dispatch, id]);

  /* SET DATA */
  useEffect(() => {
    if (data && Object.keys(data).length > 0) {
      setFormData({
        name: data.name || "",
        class: data.class || "",
        date: data.date ? data.date.split("T")[0] : "",
        note: data.note || "",
      });
    }
  }, [data]);

  /* HANDLE CHANGE */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /* SUBMIT */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.class || !formData.date) {
      toast.error("Please fill all required fields!");
      return;
    }

    dispatch(updateExamupdate({ id, data: formData }));

    toast.success("Exam update updated successfully!");
    navigate("/examupdates/list");
  };

  return (
    <div className="container card my-5">
      <form onSubmit={handleSubmit}>
        <div className="row">

          <div className="col-sm-6 mt-2">
            <label htmlFor="name">Exam Name</label>
            <input
              id="name"
              name="name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-sm-6 mt-2">
            <label htmlFor="class">Class</label>
            <input
              id="class"
              name="class"
              className="form-control"
              value={formData.class}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-sm-6 mt-2">
            <label htmlFor="date">Exam Date</label>
            <input
              id="date"
              type="date"
              name="date"
              className="form-control"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-sm-6 mt-2">
            <label htmlFor="note">Note (Optional)</label>
            <textarea
              id="note"
              name="note"
              className="form-control"
              rows="3"
              value={formData.note}
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="mt-3 text-end">
          <button className="btn btn-success" disabled={loading}>
            {loading ? "Updating..." : "Update Exam"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateExamUpdate;
