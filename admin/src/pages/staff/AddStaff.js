import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddStaff = () => {
  const [formData, setFormData] = useState({
    staff_code: "",
    first_name: "",
    last_name: "",
    gender: "",
    date_of_birth: "",

    designation: "",
    department: "",

    qualification: "",
    experience_years: "",

    mobile: "",
    alternate_mobile: "",
    email: "",

    address: "",
    city: "",
    state: "",
    pincode: "",

    joining_date: "",
    salary: "",
    pf_amount: "",

    employment_type: "",
    status: "Active",

    documents_submitted: "",
    remarks: "",
    staff_photo: null,
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "staff_photo") {
      const file = files[0];
      setFormData((prev) => ({ ...prev, staff_photo: file }));
      setPreview(file ? URL.createObjectURL(file) : null);
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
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
        `${process.env.REACT_APP_BACKEND_URL}staff`,
        data
      );

      toast.success("✅ Staff added successfully!");

      setFormData({
        staff_code: "",
        first_name: "",
        last_name: "",
        gender: "",
        date_of_birth: "",
        designation: "",
        department: "",
        qualification: "",
        experience_years: "",
        mobile: "",
        alternate_mobile: "",
        email: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        joining_date: "",
        salary: "",
        pf_amount: "",
        employment_type: "",
        status: "Active",
        documents_submitted: "",
        remarks: "",
        staff_photo: null,
      });
      setPreview(null);
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to add staff!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="mainheadig mx-4">
        <h4 className="text-white font-weight-bold">Add Staff Member</h4>
      </div>

      <form onSubmit={handleSubmit} encType="multipart/form-data">

        {/* BASIC INFO */}
        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="staff_code">Staff Code</label>
            <input id="staff_code" name="staff_code"
              className="form-control"
              value={formData.staff_code}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="first_name">First Name *</label>
            <input id="first_name" name="first_name" required
              className="form-control"
              value={formData.first_name}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="last_name">Last Name</label>
            <input id="last_name" name="last_name"
              className="form-control"
              value={formData.last_name}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* PERSONAL */}
        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="gender">Gender</label>
            <select id="gender" name="gender"
              className="form-control"
              value={formData.gender}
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
            <input id="date_of_birth" type="date"
              name="date_of_birth"
              className="form-control"
              value={formData.date_of_birth}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="joining_date">Joining Date</label>
            <input id="joining_date" type="date"
              name="joining_date"
              className="form-control"
              value={formData.joining_date}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* PROFESSIONAL */}
        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="designation">Designation *</label>
            <select id="designation" name="designation" required
              className="form-control"
              value={formData.designation}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option>Principal</option>
              <option>Vice Principal</option>
              <option>Teacher</option>
              <option>Accountant</option>
              <option>Clerk</option>
              <option>Librarian</option>
              <option>Driver</option>
              <option>Peon</option>
              <option>Security</option>
              <option>Other</option>
            </select>
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="department">Department *</label>
            <select id="department" name="department" required
              className="form-control"
              value={formData.department}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option>Administration</option>
              <option>Teaching</option>
              <option>Accounts</option>
              <option>Transport</option>
              <option>Library</option>
              <option>Maintenance</option>
              <option>Other</option>
            </select>
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="employment_type">Employment Type</label>
            <select id="employment_type" name="employment_type"
              className="form-control"
              value={formData.employment_type}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option>Permanent</option>
              <option>Contract</option>
              <option>Part Time</option>
            </select>
          </div>
        </div>

        {/* QUALIFICATION */}
        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="qualification">Qualification</label>
            <input id="qualification" name="qualification"
              className="form-control"
              value={formData.qualification}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label htmlFor="experience_years">Experience (Years)</label>
            <input id="experience_years" type="number"
              name="experience_years"
              className="form-control"
              value={formData.experience_years}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* CONTACT */}
        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="mobile">Mobile *</label>
            <input id="mobile" name="mobile" required
              className="form-control"
              value={formData.mobile}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="alternate_mobile">Alternate Mobile</label>
            <input id="alternate_mobile" name="alternate_mobile"
              className="form-control"
              value={formData.alternate_mobile}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="email">Email</label>
            <input id="email" type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* ADDRESS */}
        <label htmlFor="address">Address</label>
        <textarea id="address" name="address"
          className="form-control mb-3"
          value={formData.address}
          onChange={handleChange}
        />

        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="city">City</label>
            <input id="city" name="city"
              className="form-control"
              value={formData.city}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="state">State</label>
            <input id="state" name="state"
              className="form-control"
              value={formData.state}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="pincode">Pincode</label>
            <input id="pincode" name="pincode"
              className="form-control"
              value={formData.pincode}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* SALARY */}
        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="salary">Salary</label>
            <input id="salary" type="number"
              name="salary"
              className="form-control"
              value={formData.salary}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="pf_amount">PF Amount</label>
            <input id="pf_amount" type="number"
              name="pf_amount"
              className="form-control"
              value={formData.pf_amount}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* DOCUMENTS & REMARKS */}
        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="documents_submitted">Documents Submitted</label>
            <input id="documents_submitted" name="documents_submitted"
              className="form-control"
              value={formData.documents_submitted}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label htmlFor="remarks">Remarks</label>
            <input id="remarks" name="remarks"
              className="form-control"
              value={formData.remarks}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* PHOTO */}
        <div className="mb-3">
          <label htmlFor="staff_photo">Staff Photo</label>
          <input id="staff_photo" type="file"
            name="staff_photo"
            className="form-control"
            accept="image/*"
            onChange={handleChange}
          />
        </div>

        {preview && (
          <img src={preview} width={120} className="rounded mb-3" alt="preview" />
        )}

        <button className="btn btn-lg addbtn" disabled={loading}>
          {loading ? "Saving..." : "Add Staff"}
        </button>
      </form>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default AddStaff;
