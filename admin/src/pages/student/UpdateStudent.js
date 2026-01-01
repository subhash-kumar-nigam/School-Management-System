import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const UpdateStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    admission_no: "",
    roll_no: "",
    first_name: "",
    last_name: "",
    gender: "",
    date_of_birth: "",

    class: "",
    section: "",
    academic_year: "",
    admission_date: "",

    student_mobile: "",
    student_email: "",
    address: "",

    documents_submitted: "",
    remarks: "",
    student_photo: null,
  });

  const [preview, setPreview] = useState(null);

  /* ================= LOAD STUDENT ================= */
  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BACKEND_URL}students/${id}`)
      .then((res) => {
        const data = res.data.data;
        setFormData(data);
        if (data.student_photo) {
          setPreview(
            `${process.env.REACT_APP_BACKEND_URL}uploads/students/${data.student_photo}`
          );
        }
      })
      .catch(console.error);
  }, [id]);

  /* ================= CHANGE ================= */
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files) {
      setFormData((prev) => ({ ...prev, student_photo: files[0] }));
      setPreview(URL.createObjectURL(files[0]));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();

    Object.keys(formData).forEach((key) => {
      if (formData[key] !== "" && formData[key] !== null) {
        data.append(key, formData[key]);
      }
    });

    try {
      await axios.patch(
        `${process.env.REACT_APP_BACKEND_URL}students/${id}`,
        data
      );
      alert("✅ Student updated successfully");
      navigate("/students/list");
    } catch (err) {
      alert("❌ Update failed");
    }
  };

  return (
    <div className="container mt-4">
      <h4 className="text-white font-weight-bold mb-3">
        Update Student
      </h4>

      <div className="bg-white p-4 rounded shadow">
        <form onSubmit={handleSubmit} encType="multipart/form-data">

          {/* BASIC INFO */}
          <div className="row">
            <div className="col-md-4 mb-3">
              <label htmlFor="admission_no">Admission No</label>
              <input
                id="admission_no"
                name="admission_no"
                className="form-control"
                value={formData.admission_no || ""}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="roll_no">Roll No</label>
              <input
                id="roll_no"
                name="roll_no"
                className="form-control"
                value={formData.roll_no || ""}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="first_name">First Name</label>
              <input
                id="first_name"
                name="first_name"
                className="form-control"
                value={formData.first_name || ""}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* PERSONAL */}
          <div className="row">
            <div className="col-md-4 mb-3">
              <label htmlFor="gender">Gender</label>
              <select
                id="gender"
                name="gender"
                className="form-control"
                value={formData.gender || ""}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="date_of_birth">Date of Birth</label>
              <input
                id="date_of_birth"
                type="date"
                name="date_of_birth"
                className="form-control"
                value={formData.date_of_birth || ""}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="admission_date">Admission Date</label>
              <input
                id="admission_date"
                type="date"
                name="admission_date"
                className="form-control"
                value={formData.admission_date || ""}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* ACADEMIC */}
          <div className="row">
            <div className="col-md-4 mb-3">
              <label htmlFor="class">Class</label>
              <input
                id="class"
                name="class"
                className="form-control"
                value={formData.class || ""}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="section">Section</label>
              <input
                id="section"
                name="section"
                className="form-control"
                value={formData.section || ""}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="academic_year">Academic Year</label>
              <input
                id="academic_year"
                name="academic_year"
                className="form-control"
                value={formData.academic_year || ""}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* DOCUMENTS */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="documents_submitted">Documents Submitted</label>
              <input
                id="documents_submitted"
                name="documents_submitted"
                className="form-control"
                value={formData.documents_submitted || ""}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="remarks">Remarks</label>
              <input
                id="remarks"
                name="remarks"
                className="form-control"
                value={formData.remarks || ""}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* PHOTO */}
          <div className="mb-3">
            <label htmlFor="student_photo">Student Photo</label>
            <input
              id="student_photo"
              type="file"
              name="student_photo"
              className="form-control"
              onChange={handleChange}
            />
          </div>

          {preview && (
            <img
              src={preview}
              width={120}
              alt="preview"
              className="rounded mb-3"
            />
          )}

          <button className="btn btn-primary mt-3">
            Update Student
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateStudent;
