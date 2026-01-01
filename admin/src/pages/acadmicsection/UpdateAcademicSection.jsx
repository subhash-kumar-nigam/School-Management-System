import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getOneAcademicSection,
  updateAcademicSection,
} from "slice/academicSectionSlice";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";

const UpdateAcademicSection = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data, loading } = useSelector(
    (state) => state.academicSection
  );

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  /* ================= LOAD SINGLE DATA ================= */
  useEffect(() => {
    if (id) {
      dispatch(getOneAcademicSection(id));
    }
  }, [dispatch, id]);

  /* ================= SET FORM DATA ================= */
  useEffect(() => {
    if (data && data.id === id) {
      setFormData({
        title: data.title || "",
        description: data.description || "",
      });
    }
  }, [data, id]);

  /* ================= UPDATE ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(
        updateAcademicSection({ id, data: formData })
      ).unwrap(); // ✅ IMPORTANT

      toast.success("Academic Section updated successfully!");
      navigate("/academic-section/list");
    } catch (error) {
      toast.error(
        error?.message || "Academic Section update failed!"
      );
    }
  };

  return (
    <div className="container card my-5 p-4">
      <h4 className="mb-4">Update Academic Section</h4>

      <form onSubmit={handleSubmit}>
        {/* Title */}
        <div className="mt-3">
          <label htmlFor="title" className="form-label">
            Title
          </label>
          <input
            id="title"
            className="form-control"
            value={formData.title}
            onChange={(e) =>
              setFormData({
                ...formData,
                title: e.target.value,
              })
            }
            required
          />
        </div>

        {/* Description */}
        <div className="mt-3">
          <label htmlFor="description" className="form-label">
            Description
          </label>
          <textarea
            id="description"
            rows="4"
            className="form-control"
            value={formData.description}
            onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value,
              })
            }
            required
          />
        </div>

        {/* Button */}
        <div className="mt-4 text-end">
          <button
            type="submit"
            className="btn btn-success"
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Section"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateAcademicSection;
