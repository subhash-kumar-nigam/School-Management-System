import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getStaff, removeStaff, updateStaff } from "slice/staffSlice";
import AdminTable from "common/AdminTable";
import { toast } from "react-toastify";

const ListStaff = () => {
  const dispatch = useDispatch();
  const staffData = useSelector((state) => state.staff);

  const [selectedStaff, setSelectedStaff] = useState(null);
  const [showModal, setShowModal] = useState(false);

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
    preview: "",
  });

  /* ================= LOAD ================= */
  useEffect(() => {
    dispatch(getStaff());
  }, [dispatch]);

  /* ================= EDIT ================= */
  const handleEditClick = (staff) => {
    setSelectedStaff(staff);
    setFormData({
      ...staff,
      staff_photo: null,
      preview: staff.staff_photo
        ? `${process.env.REACT_APP_BACKEND}uploads/staff/${staff.staff_photo}`
        : "",
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedStaff(null);
  };

  /* ================= CHANGE ================= */
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData((prev) => ({
        ...prev,
        staff_photo: files[0],
        preview: URL.createObjectURL(files[0]),
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  /* ================= SAVE ================= */
  const handleSaveChanges = async () => {
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (formData[key] && key !== "preview") {
        data.append(key, formData[key]);
      }
    });

    try {
      await dispatch(updateStaff({ id: selectedStaff.id, data }));
      toast.success("Staff updated successfully");
      dispatch(getStaff());
      closeModal();
    } catch {
      toast.error("Failed to update staff");
    }
  };

  /* ================= TABLE HEADERS ================= */
  const tableHeaders = [
    { Header: "ID", accessor: "id" },
    { Header: "Staff Code", accessor: "staff_code" },
    {
      Header: "Photo",
      accessor: "staff_photo",
      Cell: ({ row }) =>
        row.original.staff_photo ? (
          <img
            src={`${process.env.REACT_APP_BACKEND}uploads/staff/${row.original.staff_photo}`}
            width={50}
            alt="staff"
          />
        ) : (
          "N/A"
        ),
    },
    {
      Header: "Name",
      Cell: ({ row }) =>
        `${row.original.first_name} ${row.original.last_name || ""}`,
    },
    { Header: "Gender", accessor: "gender" },
    { Header: "DOB", accessor: "date_of_birth" },
    { Header: "Designation", accessor: "designation" },
    { Header: "Department", accessor: "department" },
    { Header: "Qualification", accessor: "qualification" },
    { Header: "Experience", accessor: "experience_years" },
    { Header: "Mobile", accessor: "mobile" },
    { Header: "Alt Mobile", accessor: "alternate_mobile" },
    { Header: "Email", accessor: "email" },
    { Header: "Address", accessor: "address" },
    { Header: "City", accessor: "city" },
    { Header: "State", accessor: "state" },
    { Header: "Pincode", accessor: "pincode" },
    { Header: "Joining Date", accessor: "joining_date" },
    { Header: "Salary", accessor: "salary" },
    { Header: "PF", accessor: "pf_amount" },
    { Header: "Employment", accessor: "employment_type" },
    { Header: "Documents", accessor: "documents_submitted" },
    { Header: "Remarks", accessor: "remarks" },
    {
      Header: "Status",
      accessor: "status",
      Cell: ({ row }) => (
        <span
          className={`badge ${
            row.original.status === "Active"
              ? "badge-success"
              : "badge-danger"
          }`}
        >
          {row.original.status}
        </span>
      ),
    },
    {
      Header: "Actions",
      Cell: ({ row }) => (
        <>
          <button
            className="btn removebtn mx-1"
            onClick={() => dispatch(removeStaff(row.original.id))}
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
        <h4 className="text-white font-weight-bold"> Staff List</h4>
      </div>

        {staffData?.data?.length > 0 ? (
          <AdminTable tableHeaders={tableHeaders} tableData={staffData.data} />
        ) : (
          <p className="text-center mt-4">No staff found</p>
        )}
      </div>

      {/* ================= EDIT MODAL ================= */}
      {showModal && (
        <div className="modal fade show d-block">
          <div className="modal-dialog modal-xl modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Edit Staff</h5>
                <button className="close" onClick={closeModal}>
                  &times;
                </button>
              </div>

              <div className="modal-body">
                {/* SAME FIELDS AS ADD STAFF */}
                {[
                  ["staff_code", "Staff Code"],
                  ["first_name", "First Name"],
                  ["last_name", "Last Name"],
                  ["mobile", "Mobile"],
                  ["alternate_mobile", "Alternate Mobile"],
                  ["email", "Email"],
                  ["qualification", "Qualification"],
                  ["experience_years", "Experience Years"],
                  ["address", "Address"],
                  ["city", "City"],
                  ["state", "State"],
                  ["pincode", "Pincode"],
                  ["salary", "Salary"],
                  ["pf_amount", "PF Amount"],
                  ["documents_submitted", "Documents Submitted"],
                  ["remarks", "Remarks"],
                ].map(([key, label]) => (
                  <input
                    key={key}
                    name={key}
                    value={formData[key] || ""}
                    onChange={handleChange}
                    className="form-control mb-2"
                    placeholder={label}
                  />
                ))}

                <input
                  type="file"
                  name="staff_photo"
                  onChange={handleChange}
                  className="form-control mb-2"
                />

                {formData.preview && (
                  <img src={formData.preview} width={120} alt="preview" />
                )}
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

export default ListStaff;
