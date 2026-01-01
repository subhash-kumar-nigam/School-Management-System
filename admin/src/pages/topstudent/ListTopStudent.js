import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getTopStudents, removeTopStudent, updateTopStudent } from "slice/topStudentSlice";
import AdminTable from "common/AdminTable";
import { toast } from "react-toastify";

const ListTopStudent = () => {
  const dispatch = useDispatch();
  const { data: topStudents } = useSelector((state) => state.topStudent);

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    studentClass: "",
    percentage: "",
    section: "",
    image: null,
    existingImage: "",
  });

  useEffect(() => {
    dispatch(getTopStudents());
  }, [dispatch]);

  const handleEditClick = (student) => {
    setSelectedStudent(student);
    setFormData({
      name: student.name,
      studentClass: student.studentClass,
      percentage: student.percentage,
      section: student.section,
      image: null,
      existingImage: student.image
        ? `${process.env.REACT_APP_BACKEND}uploads/topstudent/${student.image}`
        : "",
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedStudent(null);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { files } = e.target;
    setFormData((prev) => ({ ...prev, image: files[0] }));
  };

  const handleSaveChanges = async () => {
    const updatedData = new FormData();
    updatedData.append("name", formData.name);
    updatedData.append("studentClass", formData.studentClass);
    updatedData.append("percentage", formData.percentage);
    updatedData.append("section", formData.section);
    if (formData.image) {
      updatedData.append("imageUpdate", formData.image);
    }

    setLoading(true);
    try {
      await dispatch(
        updateTopStudent({ id: selectedStudent.id, data: updatedData })
      ).unwrap();
      toast.success("✅ Top Student updated successfully!");
      dispatch(getTopStudents());
      closeModal();
    } catch (error) {
      toast.error("❌ Failed to update student");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      dispatch(removeTopStudent(id));
      toast.success("🗑️ Top Student removed!");
    }
  };

  const tableHeaders = [
    { Header: "ID", accessor: "id" },
    {
      Header: "Image",
      accessor: "image",
      Cell: ({ row }) =>
        row.original.image ? (
          <img
            src={`${process.env.REACT_APP_BACKEND}uploads/topstudents/${row.original.image}`}
            alt={row.original.name}
            width={50}
          />
        ) : (
          "No Image"
        ),
    },
    { Header: "Name", accessor: "name" },
    { Header: "Class", accessor: "studentClass" },
    { Header: "Section", accessor: "section" },
    { Header: "Percentage", accessor: "percentage" },
    {
      Header: "Actions",
      accessor: "actions",
      Cell: ({ row }) => (
        <>
          <button
            className="btn removebtn mx-1"
            onClick={() => handleRemove(row.original.id)}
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
          <h4 className="text-white font-weight-bold">Top Students List</h4>
        </div>

        {topStudents?.length > 0 ? (
          <AdminTable tableHeaders={tableHeaders} tableData={topStudents} />
        ) : (
          <p className="text-white mx-4">No records found.</p>
        )}
      </div>

      {showModal && selectedStudent && (
        <>
          <div className="modal fade show d-block" tabIndex="-1" role="dialog">
            <div className="modal-dialog modal-dialog-centered" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Edit Top Student</h5>
                  <button type="button" className="close" onClick={closeModal}>
                    <span>&times;</span>
                  </button>
                </div>
                <div className="modal-body">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    className="form-control mb-2"
                    placeholder="Name"
                  />
                  <input
                    type="text"
                    name="studentClass"
                    value={formData.studentClass}
                    onChange={handleFormChange}
                    className="form-control mb-2"
                    placeholder="Class"
                  />
                  <input
                    type="text"
                    name="section"
                    value={formData.section}
                    onChange={handleFormChange}
                    className="form-control mb-2"
                    placeholder="Section"
                  />
                  <input
                    type="number"
                    step="0.01"
                    name="percentage"
                    value={formData.percentage}
                    onChange={handleFormChange}
                    className="form-control mb-2"
                    placeholder="Percentage"
                  />
                  <input
                    type="file"
                    name="imageUpdate"
                    onChange={handleFileChange}
                    className="form-control mb-2"
                    accept="image/*"
                  />
                  {formData.image ? (
                    <img
                      src={URL.createObjectURL(formData.image)}
                      alt="Preview"
                      width={100}
                      className="mt-2"
                    />
                  ) : formData.existingImage ? (
                    <img
                      src={formData.existingImage}
                      alt="Existing"
                      width={100}
                      className="mt-2"
                    />
                  ) : (
                    <p>No Image</p>
                  )}
                </div>
                <div className="modal-footer">
                  <button className="btn btn-secondary" onClick={closeModal}>
                    Close
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={handleSaveChanges}
                    disabled={loading}
                  >
                    {loading ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </>
  );
};

export default ListTopStudent;
