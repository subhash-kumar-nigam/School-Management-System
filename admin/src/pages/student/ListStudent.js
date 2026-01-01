import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getStudents,
  removeStudent,
  updateStudent,
} from "slice/studentSlice";
import AdminTable from "common/AdminTable";
import { toast } from "react-toastify";

const ListStudents = () => {
  const dispatch = useDispatch();
  const studentData = useSelector((state) => state.student);

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showModal, setShowModal] = useState(false);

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
    preview: "",
  });

  /* ================= LOAD ================= */
  useEffect(() => {
    dispatch(getStudents());
  }, [dispatch]);

  /* ================= EDIT ================= */
  const handleEditClick = (student) => {
    setSelectedStudent(student);
    setFormData({
      ...student,
      student_photo: null,
      preview: student.student_photo
        ? `${process.env.REACT_APP_BACKEND}uploads/students/${student.student_photo}`
        : "",
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedStudent(null);
  };

  /* ================= CHANGE ================= */
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData((prev) => ({
        ...prev,
        student_photo: files[0],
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
      await dispatch(
        updateStudent({ id: selectedStudent.id, data })
      );
      toast.success("Student updated successfully");
      dispatch(getStudents());
      closeModal();
    } catch {
      toast.error("Failed to update student");
    }
  };

  /* ================= TABLE HEADERS (FULL) ================= */
 const tableHeaders = [
  { Header: "ID", accessor: "id" },

  /* BASIC */
  { Header: "Admission No", accessor: "admission_no" },
  { Header: "Roll No", accessor: "roll_no" },
  {
    Header: "Photo",
    accessor: "student_photo",
    Cell: ({ row }) =>
      row.original.student_photo ? (
        <img
          src={`${process.env.REACT_APP_BACKEND}uploads/students/${row.original.student_photo}`}
          width={40}
          alt="student"
        />
      ) : (
        "N/A"
      ),
  },
  {
    Header: "Student Name",
    Cell: ({ row }) =>
      `${row.original.first_name} ${row.original.last_name || ""}`,
  },
  { Header: "Gender", accessor: "gender" },
  { Header: "DOB", accessor: "date_of_birth" },

  /* ACADEMIC */
  { Header: "Class", accessor: "class" },
  { Header: "Section", accessor: "section" },
  { Header: "Academic Year", accessor: "academic_year" },
  { Header: "Admission Date", accessor: "admission_date" },
  { Header: "Previous School", accessor: "previous_school" },

  /* CONTACT */
  { Header: "Mobile", accessor: "student_mobile" },
  { Header: "Email", accessor: "student_email" },
  { Header: "Address", accessor: "address" },
  { Header: "City", accessor: "city" },
  { Header: "State", accessor: "state" },
  { Header: "Pincode", accessor: "pincode" },

  /* PARENTS */
  { Header: "Father Name", accessor: "father_name" },
  { Header: "Father Mobile", accessor: "father_mobile" },
  { Header: "Father Occupation", accessor: "father_occupation" },
  { Header: "Mother Name", accessor: "mother_name" },
  { Header: "Mother Mobile", accessor: "mother_mobile" },
  { Header: "Mother Occupation", accessor: "mother_occupation" },

  /* IDENTIFICATION */
  { Header: "Aadhar No", accessor: "aadhar_no" },
  { Header: "Nationality", accessor: "nationality" },
  { Header: "Religion", accessor: "religion" },
  { Header: "Category", accessor: "category" },

  /* DOCUMENTS */
  { Header: "Documents Submitted", accessor: "documents_submitted" },
  { Header: "Remarks", accessor: "remarks" },

  /* STATUS */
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

  /* ACTIONS */
  {
    Header: "Actions",
    Cell: ({ row }) => (
      <>
        <button
          className="btn removebtn mx-1"
          onClick={() =>
            dispatch(removeStudent(row.original.id))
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
            Student List
          </h4>
        </div>

        {studentData?.data?.length > 0 ? (
          <AdminTable
            tableHeaders={tableHeaders}
            tableData={studentData.data}
          />
        ) : (
          <p className="text-center mt-4">No students found</p>
        )}
      </div>

      {/* ================= EDIT MODAL (ALL FIELDS) ================= */}
      {showModal && (
        <div className="modal fade show d-block">
          <div className="modal-dialog modal-xl modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Edit Student</h5>
                <button className="close" onClick={closeModal}>
                  &times;
                </button>
              </div>

              <div className="modal-body">
                {Object.keys(formData)
                  .filter(
                    (k) => !["student_photo", "preview"].includes(k)
                  )
                  .map((key) => (
                    <input
                      key={key}
                      name={key}
                      value={formData[key] || ""}
                      onChange={handleChange}
                      className="form-control mb-2"
                      placeholder={key.replace(/_/g, " ").toUpperCase()}
                    />
                  ))}

                <input
                  type="file"
                  name="student_photo"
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

export default ListStudents;
