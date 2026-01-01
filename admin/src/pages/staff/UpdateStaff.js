import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const UpdateStaff = () => {
  const { id } = useParams();
  const navigate = useNavigate();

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

  /* ================= LOAD STAFF ================= */
  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BACKEND_URL}staff/${id}`)
      .then((res) => {
        const data = res.data.data;
        setFormData(data);
        if (data.staff_photo) {
          setPreview(
            `${process.env.REACT_APP_BACKEND_URL}uploads/staff/${data.staff_photo}`
          );
        }
      })
      .catch(console.error);
  }, [id]);

  /* ================= CHANGE ================= */
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData((prev) => ({ ...prev, staff_photo: files[0] }));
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
        `${process.env.REACT_APP_BACKEND_URL}staff/${id}`,
        data
      );
      alert("✅ Staff updated successfully");
      navigate("/staff/list");
    } catch (err) {
      console.error(err);
      alert("❌ Update failed");
    }
  };

  return (
    <div className="container mt-4">
      <h4 className="text-white font-weight-bold mb-3">Update Staff</h4>

      {/* SCROLL CONTAINER */}
      <div
        className="bg-white p-4 rounded shadow"
        style={{ maxHeight: "80vh", overflowY: "auto" }}
      >
        <form onSubmit={handleSubmit} encType="multipart/form-data">

          {/* BASIC INFO (3 per row) */}
          <div className="row">
            <div className="col-md-4 mb-3">
              <label htmlFor="staff_code">Staff Code</label>
              <input id="staff_code" name="staff_code"
                className="form-control"
                value={formData.staff_code || ""} onChange={handleChange} />
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="first_name">First Name</label>
              <input id="first_name" name="first_name"
                className="form-control"
                value={formData.first_name || ""} onChange={handleChange} />
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="last_name">Last Name</label>
              <input id="last_name" name="last_name"
                className="form-control"
                value={formData.last_name || ""} onChange={handleChange} />
            </div>
          </div>

          {/* PERSONAL (3 per row) */}
          <div className="row">
            <div className="col-md-4 mb-3">
              <label htmlFor="gender">Gender</label>
              <select id="gender" name="gender"
                className="form-control"
                value={formData.gender || ""} onChange={handleChange}>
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
                value={formData.date_of_birth || ""} onChange={handleChange} />
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="joining_date">Joining Date</label>
              <input id="joining_date" type="date"
                name="joining_date"
                className="form-control"
                value={formData.joining_date || ""} onChange={handleChange} />
            </div>
          </div>

          {/* PROFESSIONAL (3 per row) */}
          <div className="row">
            <div className="col-md-4 mb-3">
              <label htmlFor="designation">Designation</label>
              <select id="designation" name="designation"
                className="form-control"
                value={formData.designation || ""} onChange={handleChange}>
                <option value="">Select</option>
                <option>Principal</option>
                <option>Vice Principal</option>
                <option>Teacher</option>
                <option>Accountant</option>
                <option>Clerk</option>
                <option>Driver</option>
                <option>Peon</option>
                <option>Security</option>
                <option>Other</option>
              </select>
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="department">Department</label>
              <select id="department" name="department"
                className="form-control"
                value={formData.department || ""} onChange={handleChange}>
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
                value={formData.employment_type || ""} onChange={handleChange}>
                <option value="">Select</option>
                <option>Permanent</option>
                <option>Contract</option>
                <option>Part Time</option>
              </select>
            </div>
          </div>

          {/* ADDRESS (2 + 3 layout) */}
          <div className="mb-3">
            <label htmlFor="address">Address</label>
            <textarea id="address" name="address"
              className="form-control"
              value={formData.address || ""} onChange={handleChange} />
          </div>

          <div className="row">
            <div className="col-md-4 mb-3">
              <label htmlFor="city">City</label>
              <input id="city" name="city"
                className="form-control"
                value={formData.city || ""} onChange={handleChange} />
            </div>
            <div className="col-md-4 mb-3">
              <label htmlFor="state">State</label>
              <input id="state" name="state"
                className="form-control"
                value={formData.state || ""} onChange={handleChange} />
            </div>
            <div className="col-md-4 mb-3">
              <label htmlFor="pincode">Pincode</label>
              <input id="pincode" name="pincode"
                className="form-control"
                value={formData.pincode || ""} onChange={handleChange} />
            </div>
          </div>

          {/* SALARY (3 per row) */}
          <div className="row">
            <div className="col-md-4 mb-3">
              <label htmlFor="salary">Salary</label>
              <input id="salary" name="salary"
                className="form-control"
                value={formData.salary || ""} onChange={handleChange} />
            </div>
            <div className="col-md-4 mb-3">
              <label htmlFor="pf_amount">PF Amount</label>
              <input id="pf_amount" name="pf_amount"
                className="form-control"
                value={formData.pf_amount || ""} onChange={handleChange} />
            </div>
            <div className="col-md-4 mb-3">
              <label htmlFor="status">Status</label>
              <select id="status" name="status"
                className="form-control"
                value={formData.status} onChange={handleChange}>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>

          {/* DOCS */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="documents_submitted">Documents Submitted</label>
              <input id="documents_submitted" name="documents_submitted"
                className="form-control"
                value={formData.documents_submitted || ""} onChange={handleChange} />
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="remarks">Remarks</label>
              <input id="remarks" name="remarks"
                className="form-control"
                value={formData.remarks || ""} onChange={handleChange} />
            </div>
          </div>

          {/* PHOTO */}
          <div className="mb-3">
            <label htmlFor="staff_photo">Staff Photo</label>
            <input id="staff_photo" type="file"
              className="form-control"
              onChange={handleChange} />
          </div>

          {preview && (
            <img src={preview} width={120} alt="preview" className="rounded mb-3" />
          )}

          <button className="btn btn-primary mt-3">
            Update Staff
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateStaff;
