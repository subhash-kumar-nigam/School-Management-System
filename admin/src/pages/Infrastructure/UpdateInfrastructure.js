import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getOneInfrastructure,
  updateInfrastructure,
} from "slice/infrastructureSlice";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const BACKEND = process.env.REACT_APP_BACKEND;

const UpdateInfrastructure = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data, loading } = useSelector(
    (state) => state.infrastructure
  );

  const [formData, setFormData] = useState({
    title: "",
    image: null,
    existingImage: "",
  });

  /* ================= FETCH ================= */
  useEffect(() => {
    if (id) dispatch(getOneInfrastructure(id));
  }, [dispatch, id]);

  /* ================= SET ================= */
  useEffect(() => {
    if (data) {
      setFormData({
        title: data.title || "",
        image: null,
        existingImage: data.image
          ? `${BACKEND}uploads/infrastructures/${data.image}`
          : "",
      });
    }
  }, [data]);

  /* ================= CHANGE ================= */
  const handleChange = (e) => {
    const { name, type, value, files } = e.target;

    if (type === "file") {
      setFormData((prev) => ({ ...prev, image: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  /* ================= UPDATE ================= */
  const handleUpdate = async () => {
    if (!formData.title.trim()) {
      toast.error("Title is required");
      return;
    }

    const fd = new FormData();
    fd.append("title", formData.title);

    // 🔥 VERY IMPORTANT FIX
    if (formData.image) {
      fd.append("imageUpdate", formData.image);
    }

    try {
      await dispatch(
        updateInfrastructure({ id, data: fd })
      ).unwrap();

      toast.success("✅ Infrastructure updated successfully!");
      navigate("/infrastructure");
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to update Infrastructure");
    }
  };

  return (
    <div className="container card my-5 p-4">
      <h4 className="text-center mb-4">
        Update Infrastructure
      </h4>

      <div className="row">
        {/* TITLE */}
        <div className="col-md-6 mb-3">
          <label htmlFor="title" className="form-label">
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            className="form-control"
            value={formData.title}
            onChange={handleChange}
          />
        </div>

        {/* IMAGE */}
        <div className="col-md-6 mb-3">
          <label htmlFor="image" className="form-label">
            Update Image
          </label>
          <input
            id="image"
            type="file"
            className="form-control"
            accept="image/*"
            onChange={handleChange}
          />

          <div className="mt-2">
            {formData.image ? (
              <img
                src={URL.createObjectURL(formData.image)}
                alt="Preview"
                height={100}
              />
            ) : formData.existingImage ? (
              <img
                src={formData.existingImage}
                alt="Existing"
                height={100}
              />
            ) : (
              <p className="text-muted">No Image</p>
            )}
          </div>
        </div>
      </div>

      <div className="text-end mt-4">
        <button
          type="button"
          className="btn btn-success"
          onClick={handleUpdate}
          disabled={loading}
        >
          {loading ? "Updating..." : "Update Infrastructure"}
        </button>
      </div>
    </div>
  );
};

export default UpdateInfrastructure;
