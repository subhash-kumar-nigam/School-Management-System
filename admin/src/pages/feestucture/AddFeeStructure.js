import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFeeStructure } from "slice/feeStructureSlice";
import { toast } from "react-toastify";

const AddFeeStructure = () => {
  const [formData, setFormData] = useState({
    class_name: "",
    admission_fee: "",
    tuition_fee: "",
    exam_fee: "",
    activity_fee: "",
    installment_1: "",
    installment_2: "",
    installment_3: "",
    total_fee: 0,
  });

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.feeStructure);

  /* ===== AUTO CALCULATE TOTAL FEE ===== */
  useEffect(() => {
    const total =
      parseFloat(formData.admission_fee || 0) +
      parseFloat(formData.tuition_fee || 0) +
      parseFloat(formData.exam_fee || 0) +
      parseFloat(formData.activity_fee || 0) +
      parseFloat(formData.installment_1 || 0) +
      parseFloat(formData.installment_2 || 0) +
      parseFloat(formData.installment_3 || 0);

    setFormData((prev) => ({
      ...prev,
      total_fee: Number(total.toFixed(2)),
    }));
  }, [
    formData.admission_fee,
    formData.tuition_fee,
    formData.exam_fee,
    formData.activity_fee,
    formData.installment_1,
    formData.installment_2,
    formData.installment_3,
  ]);

  /* ===== HANDLE CHANGE ===== */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /* ===== SUBMIT ===== */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.class_name ||
      !formData.admission_fee ||
      !formData.tuition_fee
    ) {
      toast.error("Please fill Class, Admission Fee and Tuition Fee!");
      return;
    }

    dispatch(addFeeStructure(formData));
    toast.success("Fee structure added successfully!");

    /* Reset form */
    setFormData({
      class_name: "",
      admission_fee: "",
      tuition_fee: "",
      exam_fee: "",
      activity_fee: "",
      installment_1: "",
      installment_2: "",
      installment_3: "",
      total_fee: 0,
    });
  };

  return (
    <div className="container mt-5">
      <div className="mainheadig mx-4">
        <h4 className="text-white font-weight-bold">
          Add Fee Structure
        </h4>
      </div>

      <form onSubmit={handleSubmit}>
        {[
          { label: "Class Name", name: "class_name", type: "text" },
          { label: "Admission Fee", name: "admission_fee", type: "number" },
          { label: "Tuition Fee", name: "tuition_fee", type: "number" },
          { label: "Exam Fee", name: "exam_fee", type: "number" },
          { label: "Activity Fee", name: "activity_fee", type: "number" },
          { label: "Installment 1", name: "installment_1", type: "number" },
          { label: "Installment 2", name: "installment_2", type: "number" },
          { label: "Installment 3", name: "installment_3", type: "number" },
        ].map(({ label, name, type }) => (
          <input
            key={name}
            type={type}
            name={name}
            value={formData[name]}
            placeholder={label}
            onChange={handleChange}
            className="form-control mt-2"
          />
        ))}

        {/* Total Fee (Read Only) */}
        <input
          type="number"
          name="total_fee"
          value={formData.total_fee}
          placeholder="Total Fee"
          readOnly
          className="form-control mt-2 bg-light"
        />

        <button
          className="btn btn-danger mt-3"
          type="submit"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add Fee Structure"}
        </button>
      </form>
    </div>
  );
};

export default AddFeeStructure;
