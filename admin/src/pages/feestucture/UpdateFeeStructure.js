import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getOneFeeStructure,
  updateFeeStructure,
} from "slice/feeStructureSlice";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";

const UpdateFeeStructure = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { loading, data } = useSelector((state) => state.fee);

  const [formData, setFormData] = useState({
    class_name: "",
    admission_fee: 0,
    tuition_fee: 0,
    installment_1: 0,
    installment_2: 0,
    installment_3: 0,
    exam_fee: 0,
    additional_fee: 0,
    total_fee: 0,
  });

  /* ================= GET ONE ================= */
  useEffect(() => {
    dispatch(getOneFeeStructure(id));
  }, [dispatch, id]);

  /* ================= SET DATA ================= */
  useEffect(() => {
    if (data && Object.keys(data).length > 0) {
      setFormData({
        class_name: data.class_name || "",
        admission_fee: data.admission_fee || 0,
        tuition_fee: data.tuition_fee || 0,
        installment_1: data.installment_1 || 0,
        installment_2: data.installment_2 || 0,
        installment_3: data.installment_3 || 0,
        exam_fee: data.exam_fee || 0,
        additional_fee: data.additional_fee || 0,
        total_fee: data.total_fee || 0,
      });
    }
  }, [data]);

  /* ================= AUTO TOTAL ================= */
  useEffect(() => {
    const total =
      parseFloat(formData.admission_fee || 0) +
      parseFloat(formData.tuition_fee || 0) +
      parseFloat(formData.installment_1 || 0) +
      parseFloat(formData.installment_2 || 0) +
      parseFloat(formData.installment_3 || 0) +
      parseFloat(formData.exam_fee || 0) +
      parseFloat(formData.additional_fee || 0);

    setFormData((prev) => ({
      ...prev,
      total_fee: Number(total.toFixed(2)),
    }));
  }, [
    formData.admission_fee,
    formData.tuition_fee,
    formData.installment_1,
    formData.installment_2,
    formData.installment_3,
    formData.exam_fee,
    formData.additional_fee,
  ]);

  /* ================= CHANGE ================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.class_name || !formData.admission_fee || !formData.tuition_fee) {
      toast.error("Please fill required fields!");
      return;
    }

    try {
      await dispatch(updateFeeStructure({ id, data: formData })).unwrap();
      toast.success("Fee structure updated successfully!");
    } catch (error) {
      console.error("Error updating fee structure:", error);
      toast.error("Failed to update fee structure");
    }
  };

  return (
    <div className="container card my-5 p-4">
      <h4 className="mb-4">Update Fee Structure</h4>

      <form onSubmit={handleSubmit}>
        {[
          { label: "Class", name: "class_name", type: "text" },
          { label: "Admission Fee", name: "admission_fee", type: "number" },
          { label: "Tuition Fee", name: "tuition_fee", type: "number" },
          { label: "Installment 1", name: "installment_1", type: "number" },
          { label: "Installment 2", name: "installment_2", type: "number" },
          { label: "Installment 3", name: "installment_3", type: "number" },
          { label: "Exam Fee", name: "exam_fee", type: "number" },
          { label: "Additional Fee", name: "additional_fee", type: "number" },
          {
            label: "Total Fee",
            name: "total_fee",
            type: "number",
            disabled: true,
          },
        ].map(({ label, name, type, disabled }) => (
          <div className="col-sm-12 mt-2" key={name}>
            <label htmlFor={name}>{label}</label>
            <input
              id={name}
              type={type}
              name={name}
              value={formData[name]}
              onChange={handleChange}
              className="form-control"
              step="0.01"
              disabled={disabled || false}
              required={name !== "total_fee"}
            />
          </div>
        ))}

        <div className="mt-3 text-right">
          <button className="btn btn-success" disabled={loading}>
            {loading ? "Updating..." : "Update Fee Structure"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateFeeStructure;
