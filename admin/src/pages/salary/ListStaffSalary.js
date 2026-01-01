import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getStaffSalaries,
  removeStaffSalary,
  updateStaffSalary,
} from "slice/staffSalarySlice";
import AdminTable from "common/AdminTable";
import { toast } from "react-toastify";

const ListStaffSalary = () => {
  const dispatch = useDispatch();
  const salaryData = useSelector((state) => state.staffSalary);

  const [selectedSalary, setSelectedSalary] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    staff_id: "",
    staff_name: "",
    designation: "",
    department: "",
    month: "",
    year: "",
    total_working_days: "",
    total_attendance: "",
    cl_days: "",
    basic_salary: "",
    pf: "",
    paid_salary: "",
    payment_status: "",
    payment_mode: "",
    payment_date: "",
    remarks: "",
  });

  /* ================= LOAD ================= */
  useEffect(() => {
    dispatch(getStaffSalaries());
  }, [dispatch]);

  /* ================= EDIT ================= */
  const handleEditClick = (row) => {
    setSelectedSalary(row);
    setFormData({ ...row });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedSalary(null);
  };

  /* ================= CHANGE ================= */
  const handleChange = (e) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  /* ================= SAVE ================= */
  const handleSaveChanges = async () => {
    try {
      await dispatch(
        updateStaffSalary({ id: selectedSalary.id, data: formData })
      );
      toast.success("Salary updated successfully");
      dispatch(getStaffSalaries());
      closeModal();
    } catch {
      toast.error("Failed to update salary");
    }
  };

  /* ================= TABLE HEADERS ================= */
  const tableHeaders = [
    { Header: "ID", accessor: "id" },
    { Header: "Staff Name", accessor: "staff_name" },
    { Header: "Designation", accessor: "designation" },
    { Header: "Department", accessor: "department" },
    { Header: "Month", accessor: "month" },
    { Header: "Year", accessor: "year" },
    { Header: "Working Days", accessor: "total_working_days" },
    { Header: "Attendance", accessor: "total_attendance" },
    { Header: "CL", accessor: "cl_days" },
    { Header: "Basic Salary", accessor: "basic_salary" },
    { Header: "PF", accessor: "pf" },
    { Header: "Paid Salary", accessor: "paid_salary" },
    {
      Header: "Status",
      accessor: "payment_status",
      Cell: ({ row }) => (
        <span
          className={`badge ${
            row.original.payment_status === "Paid"
              ? "badge-success"
              : row.original.payment_status === "Partial"
              ? "badge-warning"
              : "badge-danger"
          }`}
        >
          {row.original.payment_status}
        </span>
      ),
    },
    { Header: "Payment Mode", accessor: "payment_mode" },
    { Header: "Payment Date", accessor: "payment_date" },
    {
      Header: "Actions",
      Cell: ({ row }) => (
        <>
          <button
            className="btn removebtn mx-1"
            onClick={() =>
              dispatch(removeStaffSalary(row.original.id))
            }
          >
            Remove
          </button>
          <button
            className="btn editbtn mx-1"
            onClick={() => handleEditClick(row.original)}
          >
            Edit
          </button>
        </>
      ),
    },
  ];

  return (
    <>
      <div className="container-fluid mt-5">
        <div className="mainheadig mx-4">
          <h4 className="text-white font-weight-bold">
            Staff Salary List
          </h4>
        </div>

        {salaryData?.data?.length > 0 ? (
          <AdminTable
            tableHeaders={tableHeaders}
            tableData={salaryData.data}
          />
        ) : (
          <p className="text-center mt-4">No salary records found</p>
        )}
      </div>

      {/* ================= EDIT MODAL ================= */}
      {showModal && (
        <div className="modal fade show d-block">
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Edit Salary</h5>
                <button className="close" onClick={closeModal}>
                  &times;
                </button>
              </div>

              <div className="modal-body">
                {Object.keys(formData).map((key) => (
                  <input
                    key={key}
                    name={key}
                    value={formData[key] || ""}
                    onChange={handleChange}
                    className="form-control mb-2"
                    placeholder={key.replace(/_/g, " ").toUpperCase()}
                  />
                ))}
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={closeModal}>
                  Close
                </button>
                <button className="btn btn-primary" onClick={handleSaveChanges}>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ListStaffSalary;
