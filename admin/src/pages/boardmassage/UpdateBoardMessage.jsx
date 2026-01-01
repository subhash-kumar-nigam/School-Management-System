import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getOneBoardMessage, updateBoardMessage } from "slice/boardMessageSlice";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const UpdateBoardMessage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data } = useSelector((state) => state.boardMessage);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    dispatch(getOneBoardMessage(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (data && data.id) {
      setFormData({
        name: data.name,
        description: data.description,
        image: data.image || "",
      });
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(updateBoardMessage({ id, data: formData }));
      toast.success("Board message updated!");
      navigate("/board-message/list");
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <div className="container card my-5 p-4">
      <h4>Edit Board Message</h4>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
        />

        <textarea
          className="form-control mb-2"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
          rows="4"
        />

        <input
          className="form-control mb-3"
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="Image URL"
        />

        <button className="btn btn-success">Update</button>
      </form>
    </div>
  );
};

export default UpdateBoardMessage;
