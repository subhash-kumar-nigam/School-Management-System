import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addBoardMessage } from "slice/boardMessageSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddBoardMessage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.boardMessage);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: null,
  });

  // 🔹 HANDLE CHANGE
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData((prev) => ({ ...prev, image: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // 🔹 SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    if (formData.image) {
      data.append("image", formData.image);
    }

    try {
      await dispatch(addBoardMessage(data));
      toast.success("Board message added successfully!");
      navigate("/board-message/list");
    } catch (error) {
      toast.error("Failed to add board message");
    }
  };

  return (
    <div className="container-fluid mt-5">
      <div className="mainheadig mx-4">
        <h4 className="text-white font-weight-bold">Add Board Message</h4>
      </div>

      <form onSubmit={handleSubmit} className="mx-4 mt-4" encType="multipart/form-data">

        {/* Name */}
        <div className="form-group mb-3">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        {/* Description */}
        <div className="form-group mb-3">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="form-control"
            rows="4"
            required
          />
        </div>

        {/* Image Upload */}
        <div className="form-group mb-3">
          <label htmlFor="image">Image</label>
          <input
            id="image"
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <button className="btn btn-success" disabled={loading}>
          Add Message
        </button>
      </form>
    </div>
  );
};

export default AddBoardMessage;
