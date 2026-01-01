import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { 
  getFeeStructures, 
  removeFeeStructure, 
  updateFeeStructure 
} from "../../slice/feeStructureSlice"; // correct relative path
import AdminTable from "common/AdminTable";
import { toast } from "react-toastify";

const ListFeeStructure = () => {
  const dispatch = useDispatch();
  const { data } = useSelector((state) => state.feeStructure);

  const [selectedFee, setSelectedFee] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    class_name: "",
    admission_fee: 0,
    tuition_fee: 0,
    exam_fee: 0,
    activity_fee: 0,
    installment_1: 0,
    installment_2: 0,
    installment_3: 0,
    total_fee: 0, // new field
  });

  // Fetch all fee structures
  useEffect(() => {
    dispatch(getFeeStructures());
  }, [dispatch]);

  // Auto-calculate total fee whenever any fee field changes
  useEffect(() => {
    const total =
      parseFloat(formData.admission_fee || 0) +
      parseFloat(formData.tuition_fee || 0) +
      parseFloat(formData.exam_fee || 0) +
      parseFloat(formData.activity_fee || 0) +
      parseFloat(formData.installment_1 || 0) +
      parseFloat(formData.installment_2 || 0) +
      parseFloat(formData.installment_3 || 0);

    setFormData((prev) => ({ ...prev, total_fee: total.toFixed(2) }));
  }, [
    formData.admission_fee,
    formData.tuition_fee,
    formData.exam_fee,
    formData.activity_fee,
    formData.installment_1,
    formData.installment_2,
    formData.installment_3,
  ]);

  // Handle edit click
  const handleEditClick = (fee) => {
    setSelectedFee(fee);
    setFormData({
      class_name: fee.class_name,
      admission_fee: fee.admission_fee,
      tuition_fee: fee.tuition_fee,
      exam_fee: fee.exam_fee,
      activity_fee: fee.activity_fee,
      installment_1: fee.installment_1,
      installment_2: fee.installment_2,
      installment_3: fee.installment_3,
      total_fee: fee.total_fee || 0,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedFee(null);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = async () => {
    try {
      await dispatch(updateFeeStructure({ id: selectedFee.id, data: formData }));
      toast.success("Fee structure updated successfully!");
      dispatch(getFeeStructures()); // refresh table
    } catch (error) {
      console.error(error);
      toast.error("Failed to update fee structure");
    }
    closeModal();
  };

  const tableHeaders = [
    { Header: "ID", accessor: "id" },
    { Header: "Class", accessor: "class_name" },
    { Header: "Admission Fee", accessor: "admission_fee" },
    { Header: "Tuition Fee", accessor: "tuition_fee" },
    { Header: "Exam Fee", accessor: "exam_fee" },
    { Header: "Activity Fee", accessor: "additional_fee" },
    { Header: "Installment 1", accessor: "installment_1" },
    { Header: "Installment 2", accessor: "installment_2" },
    { Header: "Installment 3", accessor: "installment_3" },
    { Header: "Total Fee", accessor: "total_fee" }, // display in table
    {
      Header: "Actions",
      accessor: "actions",
      Cell: ({ row }) => (
        <>
          <button
            className="btn removebtn mx-1"
            onClick={() => dispatch(removeFeeStructure(row.original.id))}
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
      <div className="container mt-5">
        <div className="mainheadig mx-4">
          <h4 className="text-white font-weight-bold">List Fee Structures</h4>
        </div>

        {data?.length > 0 ? (
          <AdminTable tableHeaders={tableHeaders} tableData={data} />
        ) : (
          <p>No fee structures available.</p>
        )}
      </div>

      {showModal && selectedFee && (
        <div className="modal fade show d-block" tabIndex="-1" role="dialog">
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Fee Structure</h5>
                <button type="button" className="close" onClick={closeModal} aria-label="Close">
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>

              <div className="modal-body">
                {[
                  { label: "Class", name: "class_name", type: "text" },
                  { label: "Admission Fee", name: "admission_fee", type: "number" },
                  { label: "Tuition Fee", name: "tuition_fee", type: "number" },
                  { label: "Exam Fee", name: "exam_fee", type: "number" },
                  { label: "Activity Fee", name: "additional_fee", type: "number" },
                  { label: "Installment 1", name: "installment_1", type: "number" },
                  { label: "Installment 2", name: "installment_2", type: "number" },
                  { label: "Installment 3", name: "installment_3", type: "number" },
                  { label: "Total Fee", name: "total_fee", type: "number", readOnly: true },
                ].map(({ label, name, type, readOnly }) => (
                  <input
                    key={name}
                    type={type}
                    name={name}
                    value={formData[name]}
                    onChange={handleFormChange}
                    className="form-control mb-2"
                    placeholder={label}
                    readOnly={readOnly || false}
                  />
                ))}
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>
                  Close
                </button>
                <button type="button" className="btn btn-primary" onClick={handleSaveChanges}>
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

export default ListFeeStructure;
