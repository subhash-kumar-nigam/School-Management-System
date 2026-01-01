import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddStaffSalary = () => {
  const [formData, setFormData] = useState({
    staff_id: "",
    staff_name: "",
    designation: "",
    department: "",

    month: "",
    year: "",

    total_working_days: "",
    total_attendance: "",
    cl_days: 0,

    basic_salary: "",
    pf: 0,
    paid_salary: 0,

    payment_status: "Pending",
    payment_mode: "Account",
    payment_date: "",

    remarks: "",
  });

  const [loading, setLoading] = useState(false);

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    setFormData((p) => ({
      ...p,
      [e.target.name]: e.target.value,
    }));
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}staff-salary`,
        formData,
        { headers: { "Content-Type": "application/json" } }
      );

      toast.success("✅ Salary added successfully!");

      setFormData({
        staff_id: "",
        staff_name: "",
        designation: "",
        department: "",
        month: "",
        year: "",
        total_working_days: "",
        total_attendance: "",
        cl_days: 0,
        basic_salary: "",
        pf: 0,
        paid_salary: 0,
        payment_status: "Pending",
        payment_mode: "Account",
        payment_date: "",
        remarks: "",
      });
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "❌ Failed to add salary"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="mainheadig mx-4">
        <h4 className="text-white font-weight-bold">
          Add Staff Monthly Salary
        </h4>
      </div>

      <form onSubmit={handleSubmit}>
        {/* ================= STAFF ================= */}
        <h5 className="mt-3">Staff Information</h5>
        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="staff_id">Staff ID *</label>
            <input
              id="staff_id"
              name="staff_id"
              required
              className="form-control"
              value={formData.staff_id}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="staff_name">Staff Name *</label>
            <input
              id="staff_name"
              name="staff_name"
              required
              className="form-control"
              value={formData.staff_name}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="designation">Designation *</label>
            <select
              id="designation"
              name="designation"
              required
              className="form-control"
              value={formData.designation}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option>Teacher</option>
              <option>Principal</option>
              <option>Vice Principal</option>
              <option>Clerk</option>
              <option>Accountant</option>
              <option>Librarian</option>
              <option>Driver</option>
              <option>Peon</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="department">Department *</label>
            <select
              id="department"
              name="department"
              required
              className="form-control"
              value={formData.department}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option>Academic</option>
              <option>Administration</option>
              <option>Transport</option>
              <option>Accounts</option>
              <option>Library</option>
              <option>Support</option>
            </select>
          </div>
        </div>

        {/* ================= MONTH ================= */}
        <h5 className="mt-3">Month & Attendance</h5>
        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="month">Month *</label>
            <select
              id="month"
              name="month"
              required
              className="form-control"
              value={formData.month}
              onChange={handleChange}
            >
              <option value="">Select</option>
              {[
                "January","February","March","April","May","June",
                "July","August","September","October","November","December",
              ].map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="year">Year *</label>
            <input
              id="year"
              name="year"
              required
              className="form-control"
              value={formData.year}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="total_working_days">Total Working Days</label>
            <input
              id="total_working_days"
              name="total_working_days"
              className="form-control"
              value={formData.total_working_days}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="total_attendance">Total Attendance</label>
            <input
              id="total_attendance"
              name="total_attendance"
              className="form-control"
              value={formData.total_attendance}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="cl_days">CL Days</label>
            <input
              id="cl_days"
              name="cl_days"
              className="form-control"
              value={formData.cl_days}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* ================= SALARY ================= */}
        <h5 className="mt-3">Salary</h5>
        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="basic_salary">Basic Salary *</label>
            <input
              id="basic_salary"
              name="basic_salary"
              required
              className="form-control"
              value={formData.basic_salary}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="pf">PF</label>
            <input
              id="pf"
              name="pf"
              className="form-control"
              value={formData.pf}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="paid_salary">Paid Salary</label>
            <input
              id="paid_salary"
              name="paid_salary"
              className="form-control"
              value={formData.paid_salary}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* ================= PAYMENT ================= */}
        <h5 className="mt-3">Payment</h5>
        <div className="row">
          <div className="col-md-4 mb-3">
            <label htmlFor="payment_status">Status</label>
            <select
              id="payment_status"
              name="payment_status"
              className="form-control"
              value={formData.payment_status}
              onChange={handleChange}
            >
              <option>Pending</option>
              <option>Paid</option>
              <option>Partial</option>
            </select>
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="payment_mode">Payment Mode</label>
            <select
              id="payment_mode"
              name="payment_mode"
              className="form-control"
              value={formData.payment_mode}
              onChange={handleChange}
            >
              <option>Account</option>
              <option>Cash</option>
              <option>Bank Transfer</option>
              <option>Cheque</option>
              <option>UPI</option>
            </select>
          </div>

          <div className="col-md-4 mb-3">
            <label htmlFor="payment_date">Payment Date</label>
            <input
              id="payment_date"
              type="date"
              name="payment_date"
              className="form-control"
              value={formData.payment_date}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="remarks">Remarks</label>
          <textarea
            id="remarks"
            name="remarks"
            className="form-control"
            value={formData.remarks}
            onChange={handleChange}
          />
        </div>

        <button className="btn btn-lg addbtn" disabled={loading}>
          {loading ? "Saving..." : "Add Salary"}
        </button>
      </form>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default AddStaffSalary;
