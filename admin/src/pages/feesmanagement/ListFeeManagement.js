import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  getFeeManagements,
  removeFeeManagement,
  updateFeeManagement,
} from "slice/feeManagementSlice";
import AdminTable from "common/AdminTable";
import { toast } from "react-toastify";

const ListFeeManagement = () => {
  const dispatch = useDispatch();
  const { data = [], loading } = useSelector(
    (state) => state.feeManagement
  );

  const [selectedFee, setSelectedFee] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({});

  /* ================= LOAD LIST ================= */
  useEffect(() => {
    dispatch(getFeeManagements());
  }, [dispatch]);

  /* ================= EDIT ================= */
  const handleEditClick = (fee) => {
    setSelectedFee(fee);
    setFormData({ ...fee });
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
      await dispatch(
        updateFeeManagement({
          id: selectedFee.id,
          data: formData,
        })
      );
      toast.success("Fee updated successfully!");
      dispatch(getFeeManagements());
    } catch (error) {
      toast.error("Failed to update fee");
    }
    closeModal();
  };

  /* ================= TABLE HEADERS (FULL MODEL) ================= */
  const tableHeaders = [
    { Header: "ID", accessor: "id" },
    { Header: "Admission No", accessor: "admission_no" },
    { Header: "Student Name", accessor: "student_name" },
    { Header: "Class", accessor: "class" },
    { Header: "Section", accessor: "section" },
    { Header: "Academic Year", accessor: "academic_year" },

    /* Fee Heads */
    { Header: "Admission Fee", accessor: "admission_fee" },
    { Header: "Tuition Fee", accessor: "tuition_fee" },
    { Header: "Transport Fee", accessor: "transport_fee" },
    { Header: "Exam Fee", accessor: "exam_fee" },
    { Header: "Lab Fee", accessor: "lab_fee" },
    { Header: "Sports Fee", accessor: "sports_fee" },
    { Header: "Library Fee", accessor: "library_fee" },

    /* Summary */
    { Header: "Total Fee", accessor: "total_fee" },
    { Header: "Discount", accessor: "discount" },
    { Header: "Net Fee", accessor: "net_fee" },

    /* Installment 1 */
    { Header: "Inst-1 Amount", accessor: "installment1_amount" },
    { Header: "Inst-1 Status", accessor: "installment1_status" },
    { Header: "Inst-1 Date", accessor: "installment1_payment_date" },
    { Header: "Inst-1 Mode", accessor: "installment1_payment_mode" },
    { Header: "Inst-1 Receipt", accessor: "installment1_receipt_no" },

    /* Installment 2 */
    { Header: "Inst-2 Amount", accessor: "installment2_amount" },
    { Header: "Inst-2 Status", accessor: "installment2_status" },
    { Header: "Inst-2 Date", accessor: "installment2_payment_date" },
    { Header: "Inst-2 Mode", accessor: "installment2_payment_mode" },
    { Header: "Inst-2 Receipt", accessor: "installment2_receipt_no" },

    /* Installment 3 */
    { Header: "Inst-3 Amount", accessor: "installment3_amount" },
    { Header: "Inst-3 Status", accessor: "installment3_status" },
    { Header: "Inst-3 Date", accessor: "installment3_payment_date" },
    { Header: "Inst-3 Mode", accessor: "installment3_payment_mode" },
    { Header: "Inst-3 Receipt", accessor: "installment3_receipt_no" },

    { Header: "Remarks", accessor: "remarks" },

    {
      Header: "Actions",
      accessor: "actions",
      Cell: ({ row }) => (
        <>
          <button
            className="btn removebtn mx-1"
            onClick={() =>
              dispatch(removeFeeManagement(row.original.id))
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
            Fee Management List (Complete)
          </h4>
        </div>

        {data.length > 0 ? (
          <AdminTable tableHeaders={tableHeaders} tableData={data} />
        ) : (
          !loading && (
            <p className="text-center mt-4">No fee records found</p>
          )
        )}
      </div>

      {/* ================= EDIT MODAL (FULL MODEL) ================= */}
      {showModal && selectedFee && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog modal-xl modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Fee Management</h5>
                <button className="close" onClick={closeModal}>
                  <span>&times;</span>
                </button>
              </div>

              <div className="modal-body">
                <div className="row">
                  {Object.keys(formData).map(
                    (field) =>
                      field !== "id" &&
                      field !== "createdAt" &&
                      field !== "updatedAt" && (
                        <div className="col-sm-6 mb-2" key={field}>
                          <input
                            name={field}
                            value={formData[field] ?? ""}
                            onChange={handleFormChange}
                            className="form-control"
                            placeholder={field
                              .replace(/_/g, " ")
                              .toUpperCase()}
                          />
                        </div>
                      )
                  )}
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

export default ListFeeManagement;
