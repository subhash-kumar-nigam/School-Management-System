import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchFeeStructures } from "../../slice/feestuctureSlice";

const FeeStructure = () => {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.feeStructures);

  useEffect(() => {
    dispatch(fetchFeeStructures());
  }, [dispatch]);

  // 💰 Format numbers as Indian currency (₹4,000.00)
  const formatCurrency = (value) => {
    if (!value || isNaN(value)) return "-";
    return `₹${Number(value).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  // 🚀 Payment Handler
  const handlePayment = (className) => {
    alert(`Redirecting to online payment for ${className}`);
    // here you can integrate Razorpay, Paytm, or Stripe as needed
  };

  if (loading)
    return (
      <p className="text-center mt-10 text-gray-500">
        Loading fee structures...
      </p>
    );
  if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;

  return (
    <>
      {/* Header */}

      {/* Table Section */}
      <div className="container mx-auto px-4 py-12">
        {list.length > 0 ? (
          list.map((fee) => (
            <div
              key={fee.id}
              className="bg-white rounded-xl shadow-lg border overflow-hidden mb-10"
            >
              {/* Table Header */}
              <strong>
                {" "}
                <div
                  className="bg-green-100  text-[#008300]
 text-center py-3 text-xl font-bold"
                >
                  {fee.class_name || "Nursery to Sr. Kg."}
                </div>
              </strong>

              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse border border-gray-400">
                  <thead className="bg-gray-200">
                    <tr>
                      <th className="border border-gray-400 text-[#EF4444] font-bold  px-4 py-2 text-left">
                        Fees Structures
                      </th>
                      <th className="border border-gray-400 text-[#EF4444] font-bold px-4 py-2">
                        1st Installment
                      </th>
                      <th className="border border-gray-400 text-[#EF4444] font-bold px-4 py-2">
                        2nd Installment
                      </th>
                      <th className="border border-gray-400 text-[#EF4444] font-bold px-4 py-2">
                        3rd Installment
                      </th>
                      <th className="border border-gray-400 text-[#EF4444] font-bold px-4 py-2">
                        Total
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {/* Admission Fee Row */}
                    <tr>
                      <td
                        className="border text-[#008300]
 border-gray-400 px-4 py-2 font-bold"
                      >
                        Admission Fees
                      </td>
                      <td className="border border-gray-400 px-4 py-2 text-center">
                        {formatCurrency(fee.admission_fee)}
                      </td>
                      <td className="border border-gray-400 px-4 py-2 text-center">
                        -
                      </td>
                      <td className="border border-gray-400 px-4 py-2 text-center">
                        -
                      </td>
                      <td className="border border-gray-400 px-4 py-2 text-center">
                        {formatCurrency(fee.admission_fee)}
                      </td>
                    </tr>

                    {/* Tuition Fee Row */}
                    <tr>
                      <td
                        className="border text-[#008300]
 border-gray-400 px-4 py-2 font-bold"
                      >
                        Tuition Fees
                      </td>
                      <td className="border border-gray-400 px-4 py-2 text-center">
                        {formatCurrency(fee.installment_1)}
                      </td>
                      <td className="border border-gray-400 px-4 py-2 text-center">
                        {formatCurrency(fee.installment_2)}
                      </td>
                      <td className="border border-gray-400 px-4 py-2 text-center">
                        {formatCurrency(fee.installment_3)}
                      </td>
                      <td className="border border-gray-400 px-4 py-2 text-center">
                        {formatCurrency(fee.tuition_fee)}
                      </td>
                    </tr>

                    {/* For New Students */}
                    <tr className="bg-gray-100">
                      <td
                        className="border text-[#008300]
 border-gray-400 px-4 py-2 font-bold"
                      >
                        For New Students
                      </td>
                      <td className="border border-gray-400 px-4 py-2 text-center">
                        {formatCurrency(
                          Number(fee.admission_fee || 0) +
                            Number(fee.installment_1 || 0)
                        )}
                      </td>
                      <td className="border border-gray-400 px-4 py-2 text-center">
                        {formatCurrency(fee.installment_2)}
                      </td>
                      <td className="border border-gray-400 px-4 py-2 text-center">
                        {formatCurrency(fee.installment_3)}
                      </td>
                      <td
                        className="border border-gray-400 px-4 py-2 text-center font-bold text-[#008300]
"
                      >
                        {formatCurrency(fee.total_fee)}
                      </td>
                    </tr>

                    {/* For Regular Students */}
                    <tr>
                      <td
                        className="border text-[#008300]
 border-gray-400 px-4 py-2 font-bold"
                      >
                        For Regular Students
                      </td>
                      <td className="border border-gray-400 px-4 py-2 text-center">
                        {formatCurrency(fee.installment_1)}
                      </td>
                      <td className="border border-gray-400 px-4 py-2 text-center">
                        {formatCurrency(fee.installment_2)}
                      </td>
                      <td className="border border-gray-400 px-4 py-2 text-center">
                        {formatCurrency(fee.installment_3)}
                      </td>
                      <td
                        className="border border-gray-400 px-4 py-2 text-center font-bold text-[#008300]
"
                      >
                        {formatCurrency(fee.tuition_fee)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Footer Note */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-4 py-4 border-t border-gray-300 bg-gray-50">
                <p className="text-sm text-[#EF4444] font-bold italic">
                  *Please complete the fee payment before the due date to avoid
                  late charges.
                </p>

                {/* Online Payment Button */}
                {/* <button
                  onClick={() => handlePayment(fee.class_name)}
                  className="bg-gradient-to-r from-blue-500 via-purple-500 to-orange-400 text-white font-semibold px-6 py-2 rounded-full hover:scale-105 transition transform shadow-md"
                >
                  Pay Online
                </button> */}
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">
            No fee structures available.
          </p>
        )}
      </div>
    </>
  );
};

export default FeeStructure;
