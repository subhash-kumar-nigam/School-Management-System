import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getOneFeeManagement,
  updateFeeManagement,
} from "slice/feeManagementSlice";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";

const UpdateFeeManagement = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, data } = useSelector(
    (state) => state.feeManagement
  );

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
    installment2_amount: "",
    installment2_status: "Unpaid",
    installment3_amount: "",
    installment3_status: "Unpaid",

    remarks: "",
  });

  /* ================= GET ONE ================= */
  useEffect(() => {
    dispatch(getOneFeeManagement(id));
  }, [dispatch, id]);

  /* ================= SET DATA ================= */
  useEffect(() => {
    if (data && Object.keys(data).length > 0) {
      setFormData(data);
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(updateFeeManagement({ id, data: formData }));
      toast.success("Fee updated successfully!");
      navigate("/feesmanagement/list");
    } catch (error) {
      toast.error("Failed to update fee");
    }
  };

  return (
    <div className="container card my-5">
      <form onSubmit={handleSubmit}>
        <div className="row">

          {/* ================= Student Info ================= */}
          {[
            "admission_no",
            "student_name",
            "class",
            "section",
            "academic_year",
          ].map((field) => (
            <div className="col-sm-6 mt-2" key={field}>
              <label htmlFor={field}>
                {field.replace("_", " ").toUpperCase()}
              </label>
              <input
                id={field}
                type="text"
                name={field}
                value={formData[field] || ""}
                className="form-control"
                onChange={handleChange}
                required
              />
            </div>
          ))}

          {/* ================= Fee Heads ================= */}
          {[
            "admission_fee",
            "tuition_fee",
            "transport_fee",
            "exam_fee",
            "lab_fee",
            "sports_fee",
            "library_fee",
            "total_fee",
            "discount",
            "net_fee",
          ].map((field) => (
            <div className="col-sm-4 mt-2" key={field}>
              <label htmlFor={field}>
                {field.replace("_", " ").toUpperCase()}
              </label>
              <input
                id={field}
                type="number"
                name={field}
                value={formData[field] || ""}
                className="form-control"
                onChange={handleChange}
              />
            </div>
          ))}

          {/* ================= Installments ================= */}
          {[1, 2, 3].map((i) => (
            <React.Fragment key={i}>
              <div className="col-sm-4 mt-2">
                <label htmlFor={`installment${i}_amount`}>
                  Installment {i} Amount
                </label>
                <input
                  id={`installment${i}_amount`}
                  type="number"
                  name={`installment${i}_amount`}
                  value={formData[`installment${i}_amount`] || ""}
                  className="form-control"
                  onChange={handleChange}
                />
              </div>

              <div className="col-sm-4 mt-2">
                <label htmlFor={`installment${i}_status`}>
                  Installment {i} Status
                </label>
                <select
                  id={`installment${i}_status`}
                  name={`installment${i}_status`}
                  value={formData[`installment${i}_status`] || "Unpaid"}
                  className="form-control"
                  onChange={handleChange}
                >
                  <option value="Unpaid">Unpaid</option>
                  <option value="Paid">Paid</option>
                  <option value="Partial">Partial</option>
                </select>
              </div>
            </React.Fragment>
          ))}

          {/* ================= Remarks ================= */}
          <div className="col-sm-12 mt-2">
            <label htmlFor="remarks">Remarks</label>
            <textarea
              id="remarks"
              name="remarks"
              value={formData.remarks || ""}
              className="form-control"
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="mt-3 text-right">
          <button className="btn btn-success" disabled={loading}>
            Update Fee
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateFeeManagement;
