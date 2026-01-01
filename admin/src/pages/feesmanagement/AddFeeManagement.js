import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFeeManagement } from "slice/feeManagementSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddFeeManagement = () => {
  const [formData, setFormData] = useState({
    admission_no: "",
    student_name: "",
    class: "",
    section: "",
    academic_year: "",

    admission_fee: "",
    tuition_fee: "",
    transport_fee: "",
    exam_fee: "",
    lab_fee: "",
    sports_fee: "",
    library_fee: "",

    total_fee: "",
    discount: "",
    net_fee: "",

    installment1_amount: "",
    installment1_status: "Unpaid",
    installment1_payment_date: "",
    installment1_payment_mode: "",
    installment1_receipt_no: "",

    installment2_amount: "",
    installment2_status: "Unpaid",
    installment2_payment_date: "",
    installment2_payment_mode: "",
    installment2_receipt_no: "",

    installment3_amount: "",
    installment3_status: "Unpaid",
    installment3_payment_date: "",
    installment3_payment_mode: "",
    installment3_receipt_no: "",

    remarks: "",
  });

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.feeManagement);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addFeeManagement(formData));
    toast.success("Fee record added successfully!");
    navigate("/feesmanagement/list");
  };

  const renderInstallment = (i) => (
    <>
      <div className="col-12 mt-4">
        <h6 className="font-weight-bold text-primary">
          Installment {i}
        </h6>
      </div>

      <div className="col-sm-2 mt-2">
        <label htmlFor={`installment${i}_amount`}>Amount</label>
        <input
          id={`installment${i}_amount`}
          type="number"
          name={`installment${i}_amount`}
          className="form-control"
          onChange={handleChange}
        />
      </div>

      <div className="col-sm-2 mt-2">
        <label htmlFor={`installment${i}_status`}>Status</label>
        <select
          id={`installment${i}_status`}
          name={`installment${i}_status`}
          className="form-control"
          onChange={handleChange}
        >
          <option value="Unpaid">Unpaid</option>
          <option value="Paid">Paid</option>
          <option value="Partial">Partial</option>
        </select>
      </div>

      <div className="col-sm-2 mt-2">
        <label htmlFor={`installment${i}_payment_date`}>Payment Date</label>
        <input
          id={`installment${i}_payment_date`}
          type="date"
          name={`installment${i}_payment_date`}
          className="form-control"
          onChange={handleChange}
        />
      </div>

      <div className="col-sm-3 mt-2">
        <label htmlFor={`installment${i}_payment_mode`}>Payment Mode</label>
        <select
          id={`installment${i}_payment_mode`}
          name={`installment${i}_payment_mode`}
          className="form-control"
          onChange={handleChange}
        >
          <option value="">Select</option>
          <option value="Cash">Cash</option>
          <option value="UPI">UPI</option>
          <option value="Card">Card</option>
          <option value="Bank Transfer">Bank Transfer</option>
          <option value="Cheque">Cheque</option>
        </select>
      </div>

      <div className="col-sm-3 mt-2">
        <label htmlFor={`installment${i}_receipt_no`}>Receipt No</label>
        <input
          id={`installment${i}_receipt_no`}
          name={`installment${i}_receipt_no`}
          className="form-control"
          onChange={handleChange}
        />
      </div>

      <hr className="col-12 my-3" />
    </>
  );

  return (
    <div className="container-fluid mt-5">
      <div className="mainheadig mx-4">
        <h4 className="text-white font-weight-bold">
          Add Fee Management
        </h4>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="row mx-4">

          {/* ================= STUDENT INFO ================= */}
          {[
            ["admission_no", "Admission No"],
            ["student_name", "Student Name"],
            ["class", "Class"],
            ["section", "Section"],
            ["academic_year", "Academic Year"],
          ].map(([name, label]) => (
            <div className="col-sm-4 mt-3" key={name}>
              <label htmlFor={name}>{label}</label>
              <input
                id={name}
                name={name}
                className="form-control"
                onChange={handleChange}
                required={name !== "section" && name !== "academic_year"}
              />
            </div>
          ))}

          {/* ================= FEE HEADS ================= */}
          {[
            "admission_fee",
            "tuition_fee",
            "transport_fee",
            "exam_fee",
            "lab_fee",
            "sports_fee",
            "library_fee",
          ].map((field) => (
            <div className="col-sm-3 mt-3" key={field}>
              <label htmlFor={field}>
                {field.replace("_", " ").toUpperCase()}
              </label>
              <input
                id={field}
                type="number"
                name={field}
                className="form-control"
                onChange={handleChange}
              />
            </div>
          ))}

          {/* ================= SUMMARY ================= */}
          {["total_fee", "discount", "net_fee"].map((field) => (
            <div className="col-sm-3 mt-3" key={field}>
              <label htmlFor={field}>
                {field.replace("_", " ").toUpperCase()}
              </label>
              <input
                id={field}
                type="number"
                name={field}
                className="form-control"
                onChange={handleChange}
              />
            </div>
          ))}

          {/* ================= INSTALLMENTS ================= */}
          {renderInstallment(1)}
          {renderInstallment(2)}
          {renderInstallment(3)}

          {/* ================= REMARKS ================= */}
          <div className="col-sm-12 mt-3">
            <label htmlFor="remarks">Remarks</label>
            <textarea
              id="remarks"
              name="remarks"
              className="form-control"
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="mt-4 text-right mx-4">
          <button className="btn btn-lg addbtn" disabled={loading}>
            Add Fee
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddFeeManagement;
