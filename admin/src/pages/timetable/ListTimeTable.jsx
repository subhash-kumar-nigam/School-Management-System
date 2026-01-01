import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  getTimeTables,
  removeTimeTable,
  updateTimeTable,
} from "slice/timetableSlice";
import AdminTable from "common/AdminTable";
import { toast } from "react-toastify";

const BACKEND = process.env.REACT_APP_BACKEND;

const ListTimeTable = () => {
  const dispatch = useDispatch();
  const timetableData = useSelector((state) => state.timetable);

  const [selectedTimeTable, setSelectedTimeTable] = useState(null);
  const [showModal, setShowModal] = useState(false);

  /* ================= FORM DATA ================= */
  const [formData, setFormData] = useState({
    class_name: "",
    section: "",
    total_students: "",
    class_teacher: "",
    room_number: "",
    academic_year: "",
    total_periods: "",
    period_duration: "",
    all_subjects: "",
    lab_list: "",
    timetable_image: "",
    is_active: true,
  });

  /* ================= LOAD LIST ================= */
  useEffect(() => {
    dispatch(getTimeTables());
  }, [dispatch]);

  /* ================= EDIT CLICK ================= */
  const handleEditClick = (row) => {
    setSelectedTimeTable(row);
    setFormData({
      class_name: row.class_name || "",
      section: row.section || "",
      total_students: row.total_students || "",
      class_teacher: row.class_teacher || "",
      room_number: row.room_number || "",
      academic_year: row.academic_year || "",
      total_periods: row.total_periods || "",
      period_duration: row.period_duration || "",
      all_subjects: row.all_subjects || "",
      lab_list: row.lab_list || "",
      timetable_image: row.timetable_image || "",
      is_active: row.is_active,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedTimeTable(null);
  };

  /* ================= FORM CHANGE ================= */
  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  /* ================= SAVE ================= */
  const handleSaveChanges = () => {
    dispatch(
      updateTimeTable({
        id: selectedTimeTable.id,
        data: formData,
      })
    );

    toast.success("TimeTable updated successfully!");
    dispatch(getTimeTables());
    closeModal();
  };

  /* ================= TABLE HEADERS ================= */
  const tableHeaders = [
    { Header: "ID", accessor: "id" },
    { Header: "Class", accessor: "class_name" },
    { Header: "Section", accessor: "section" },
    { Header: "Class Teacher", accessor: "class_teacher" },
    { Header: "Room Number", accessor: "room_number" },
    { Header: "Total Students", accessor: "total_students" },
    { Header: "Academic Year", accessor: "academic_year" },
    { Header: "Total Periods", accessor: "total_periods" },
    { Header: "Period Duration", accessor: "period_duration" },
    { Header: "All Subjects", accessor: "all_subjects" },
    { Header: "Labs", accessor: "lab_list" },

    /* ================= IMAGE (ESLINT SAFE) ================= */
    {
      Header: "Timetable Image",
      accessor: "timetable_image",
      Cell: ({ row }) =>
        row.original.timetable_image ? (
          <button
            type="button"
            onClick={() =>
              window.open(
                `${BACKEND}uploads/timetables/${row.original.timetable_image}`,
                "_blank"
              )
            }
            style={{
              background: "transparent",
              border: "none",
              padding: 0,
              cursor: "pointer",
            }}
          >
            <img
              src={`${BACKEND}uploads/timetables/${row.original.timetable_image}`}
              alt="Timetable"
              width={80}
              style={{
                height: "60px",
                objectFit: "cover",
                borderRadius: "5px",
                border: "1px solid #ddd",
              }}
            />
          </button>
        ) : (
          "No Image"
        ),
    },

    {
      Header: "Status",
      accessor: "is_active",
      Cell: ({ value }) => (
        <span className={value ? "text-success" : "text-danger"}>
          {value ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      Header: "Actions",
      Cell: ({ row }) => (
        <>
          <button
            className="btn removebtn mx-1"
            onClick={() => dispatch(removeTimeTable(row.original.id))}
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
      {/* ================= LIST ================= */}
      <div className="container-fluid mt-5">
        <div className="mainheadig mx-4">
          <h4 className="text-white font-weight-bold">
            Time Table List
          </h4>
        </div>

        {timetableData?.data?.length > 0 && (
          <AdminTable
            tableHeaders={tableHeaders}
            tableData={timetableData.data}
          />
        )}
      </div>

      {/* ================= EDIT MODAL ================= */}
      {showModal && selectedTimeTable && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">Edit Time Table</h5>
                <button className="close" onClick={closeModal}>
                  <span>&times;</span>
                </button>
              </div>

              <div className="modal-body">
                <div className="row">

                  <div className="col-md-12 mb-2">
                    <input
                      name="timetable_image"
                      value={formData.timetable_image}
                      onChange={handleFormChange}
                      className="form-control"
                      placeholder="Timetable Image Path"
                    />
                  </div>

                  {formData.timetable_image && (
                    <div className="col-md-12 mb-2">
                      <img
                        src={`${BACKEND}uploads/timetables/${formData.timetable_image}`}
                        alt="Preview"
                        width={150}
                        style={{
                          borderRadius: "6px",
                          border: "1px solid #ddd",
                        }}
                      />
                    </div>
                  )}

                  <div className="col-md-12">
                    <label>
                      <input
                        type="checkbox"
                        name="is_active"
                        checked={formData.is_active}
                        onChange={handleFormChange}
                        className="mr-2"
                      />
                      Active
                    </label>
                  </div>

                </div>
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

export default ListTimeTable;
