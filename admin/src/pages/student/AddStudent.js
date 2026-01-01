import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddStudent = () => {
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
    previous_school: "",

    student_mobile: "",
    student_email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",

    father_name: "",
    father_mobile: "",
    father_occupation: "",

    mother_name: "",
    mother_mobile: "",
    mother_occupation: "",

    aadhar_no: "",
    nationality: "",
    religion: "",
    category: "",

    documents_submitted: "",
    status: "Active",
    remarks: "",
    student_photo: null,
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "student_photo") {
      const file = files[0];
      setFormData((p) => ({ ...p, student_photo: file }));
      setPreview(file ? URL.createObjectURL(file) : null);
    } else {
      setFormData((p) => ({ ...p, [name]: value }));
    }
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== "" && formData[key] !== null) {
          data.append(key, formData[key]);
        }
      });

      await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}students`,
        data
      );

      toast.success("✅ Student added successfully!");
      setPreview(null);

      setFormData({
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
        previous_school: "",
        student_mobile: "",
        student_email: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        father_name: "",
        father_mobile: "",
        father_occupation: "",
        mother_name: "",
        mother_mobile: "",
        mother_occupation: "",
        aadhar_no: "",
        nationality: "",
        religion: "",
        category: "",
        documents_submitted: "",
        status: "Active",
        remarks: "",
        student_photo: null,
      });
    } catch {
      toast.error("❌ Failed to add student!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="mainheadig mx-4">
        <h4 className="text-white font-weight-bold">Add Student</h4>
      </div>

      <form onSubmit={handleSubmit} encType="multipart/form-data">

        {/* ================= BASIC INFO ================= */}
        <h5 className="mt-3">Basic Information</h5>
        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="admission_no">Admission No *</label>
            <input id="admission_no" name="admission_no" required
              className="form-control"
              value={formData.admission_no}
              onChange={handleChange} />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="roll_no">Roll No</label>
            <input id="roll_no" name="roll_no"
              className="form-control"
              value={formData.roll_no}
              onChange={handleChange} />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="first_name">First Name *</label>
            <input id="first_name" name="first_name" required
              className="form-control"
              value={formData.first_name}
              onChange={handleChange} />
          </div>
        </div>

        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="last_name">Last Name</label>
            <input id="last_name" name="last_name"
              className="form-control"
              value={formData.last_name}
              onChange={handleChange} />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="gender">Gender *</label>
            <select id="gender" name="gender" required
              className="form-control"
              value={formData.gender}
              onChange={handleChange}>
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="date_of_birth">Date of Birth *</label>
            <input id="date_of_birth" type="date" name="date_of_birth" required
              className="form-control"
              value={formData.date_of_birth}
              onChange={handleChange} />
          </div>
        </div>

        {/* ================= ACADEMIC ================= */}
        <h5 className="mt-3">Academic Information</h5>
        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="class">Class *</label>
            <input id="class" name="class" required
              className="form-control"
              value={formData.class}
              onChange={handleChange} />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="section">Section</label>
            <input id="section" name="section"
              className="form-control"
              value={formData.section}
              onChange={handleChange} />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="academic_year">Academic Year</label>
            <input id="academic_year" name="academic_year"
              className="form-control"
              value={formData.academic_year}
              onChange={handleChange} />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="admission_date">Admission Date</label>
            <input id="admission_date" type="date" name="admission_date"
              className="form-control"
              value={formData.admission_date}
              onChange={handleChange} />
          </div>

          <div className="col-md-6 mb-3">
            <label htmlFor="previous_school">Previous School</label>
            <input id="previous_school" name="previous_school"
              className="form-control"
              value={formData.previous_school}
              onChange={handleChange} />
          </div>
        </div>

        {/* ================= CONTACT ================= */}
        <h5 className="mt-3">Contact Information</h5>
        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="student_mobile">Student Mobile</label>
            <input id="student_mobile" name="student_mobile"
              className="form-control"
              value={formData.student_mobile}
              onChange={handleChange} />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="student_email">Student Email</label>
            <input id="student_email" name="student_email" type="email"
              className="form-control"
              value={formData.student_email}
              onChange={handleChange} />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="pincode">Pincode</label>
            <input id="pincode" name="pincode"
              className="form-control"
              value={formData.pincode}
              onChange={handleChange} />
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="address">Address</label>
          <textarea id="address" name="address"
            className="form-control"
            value={formData.address}
            onChange={handleChange} />
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="city">City</label>
            <input id="city" name="city"
              className="form-control"
              value={formData.city}
              onChange={handleChange} />
          </div>

          <div className="col-md-6 mb-3">
            <label htmlFor="state">State</label>
            <input id="state" name="state"
              className="form-control"
              value={formData.state}
              onChange={handleChange} />
          </div>
        </div>

        {/* ================= PARENTS ================= */}
        <h5 className="mt-3">Parent Details</h5>
        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="father_name">Father Name</label>
            <input id="father_name" name="father_name"
              className="form-control"
              value={formData.father_name}
              onChange={handleChange} />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="father_mobile">Father Mobile</label>
            <input id="father_mobile" name="father_mobile"
              className="form-control"
              value={formData.father_mobile}
              onChange={handleChange} />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="father_occupation">Father Occupation</label>
            <input id="father_occupation" name="father_occupation"
              className="form-control"
              value={formData.father_occupation}
              onChange={handleChange} />
          </div>
        </div>

        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="mother_name">Mother Name</label>
            <input id="mother_name" name="mother_name"
              className="form-control"
              value={formData.mother_name}
              onChange={handleChange} />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="mother_mobile">Mother Mobile</label>
            <input id="mother_mobile" name="mother_mobile"
              className="form-control"
              value={formData.mother_mobile}
              onChange={handleChange} />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="mother_occupation">Mother Occupation</label>
            <input id="mother_occupation" name="mother_occupation"
              className="form-control"
              value={formData.mother_occupation}
              onChange={handleChange} />
          </div>
        </div>

        {/* ================= IDENTIFICATION ================= */}
        <h5 className="mt-3">Identification</h5>
        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="aadhar_no">Aadhar No</label>
            <input id="aadhar_no" name="aadhar_no"
              className="form-control"
              value={formData.aadhar_no}
              onChange={handleChange} />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="nationality">Nationality</label>
            <input id="nationality" name="nationality"
              className="form-control"
              value={formData.nationality}
              onChange={handleChange} />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="religion">Religion</label>
            <input id="religion" name="religion"
              className="form-control"
              value={formData.religion}
              onChange={handleChange} />
          </div>
        </div>

        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="category">Category</label>
            <select id="category" name="category"
              className="form-control"
              value={formData.category}
              onChange={handleChange}>
              <option value="">Select</option>
              <option>General</option>
              <option>OBC</option>
              <option>SC</option>
              <option>ST</option>
              <option>Other</option>
            </select>
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="status">Status</label>
            <select id="status" name="status"
              className="form-control"
              value={formData.status}
              onChange={handleChange}>
              <option>Active</option>
              <option>Inactive</option>
              <option>Transferred</option>
              <option>Passed Out</option>
            </select>
          </div>
        </div>

        {/* ================= DOCUMENTS ================= */}
        <h5 className="mt-3">Documents</h5>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="documents_submitted">Documents Submitted</label>
            <input id="documents_submitted" name="documents_submitted"
              className="form-control"
              value={formData.documents_submitted}
              onChange={handleChange} />
          </div>

          <div className="col-md-6 mb-3">
            <label htmlFor="remarks">Remarks</label>
            <input id="remarks" name="remarks"
              className="form-control"
              value={formData.remarks}
              onChange={handleChange} />
          </div>
        </div>

        {/* ================= PHOTO ================= */}
        <div className="mb-3">
          <label htmlFor="student_photo">Student Photo</label>
          <input id="student_photo" type="file" name="student_photo"
            className="form-control"
            accept="image/*"
            onChange={handleChange} />
        </div>

        {preview && (
          <img src={preview} width={120} className="rounded mb-3" alt="preview" />
        )}

        <button className="btn btn-lg addbtn" disabled={loading}>
          {loading ? "Saving..." : "Add Student"}
        </button>
      </form>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default AddStudent;
