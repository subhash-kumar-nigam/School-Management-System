import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getSyllabuses,
  removeSyllabus,
  updateSyllabus,
} from "slice/syllabusSlice";
import AdminTable from "common/AdminTable";
import { toast } from "react-toastify";

const ListSyllabus = () => {
  const dispatch = useDispatch();
  const syllabusData = useSelector((state) => state.syllabus);

  const [selectedSyllabus, setSelectedSyllabus] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    class_name: "",
    subject1: "",
    subject2: "",
    subject3: "",
    subject4: "",
    subject5: "",
    subject6: "",
  });

  // ================= FETCH =================
  useEffect(() => {
    dispatch(getSyllabuses());
  }, [dispatch]);

  // ================= EDIT =================
  const handleEditClick = (syllabus) => {
    setSelectedSyllabus(syllabus);
    setFormData({
      class_name: syllabus.class_name,
      subject1: syllabus.subject1,
      subject2: syllabus.subject2,
      subject3: syllabus.subject3,
      subject4: syllabus.subject4,
      subject5: syllabus.subject5,
      subject6: syllabus.subject6,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedSyllabus(null);
  };

  // ================= FORM CHANGE =================
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= SAVE =================
  const handleSaveChanges = async () => {
    try {
      await dispatch(
        updateSyllabus({
          id: selectedSyllabus.id,
          data: formData,
        })
      );
      toast.success("Syllabus updated successfully!");
      dispatch(getSyllabuses()); // refresh list
    } catch (error) {
      toast.error("Failed to update syllabus");
    }
    closeModal();
  };

  // ================= TABLE =================
  const tableHeaders = [
    { Header: "ID", accessor: "id" },
    { Header: "class_name", accessor: "class_name" },
    { Header: "Subject 1", accessor: "subject1" },
    { Header: "Subject 2", accessor: "subject2" },
    { Header: "Subject 3", accessor: "subject3" },
    { Header: "Subject 4", accessor: "subject4" },
    { Header: "Subject 5", accessor: "subject5" },
    { Header: "Subject 6", accessor: "subject6" },
    {
      Header: "Actions",
      accessor: "actions",
      Cell: ({ row }) => (
        <>
          <button
            className="btn removebtn mx-1"
            onClick={() => dispatch(removeSyllabus(row.original.id))}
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
          <h4 className="text-white font-weight-bold">Syllabus List</h4>
        </div>

        {syllabusData?.data?.length > 0 && (
          <AdminTable
            tableHeaders={tableHeaders}
            tableData={syllabusData.data}
          />
        )}
      </div>

      {/* ================= EDIT MODAL ================= */}
      {showModal && selectedSyllabus && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">Edit Syllabus</h5>
                <button className="close" onClick={closeModal}>
                  <span>&times;</span>
                </button>
              </div>

              <div className="modal-body">
                <input
                  type="text"
                  name="class"
                  value={formData.class}
                  onChange={handleFormChange}
                  className="form-control mb-2"
                  placeholder="Class"
                />

                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <input
                    key={i}
                    type="text"
                    name={`subject${i}`}
                    value={formData[`subject${i}`]}
                    onChange={handleFormChange}
                    className="form-control mb-2"
                    placeholder={`Subject ${i}`}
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

export default ListSyllabus;
