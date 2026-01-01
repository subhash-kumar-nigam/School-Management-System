// src/pages/ExaminationUpdates.js
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchExamUpdates } from "../../slice/examUpdateSlice"; 


const ExaminationUpdates = () => {
  const dispatch = useDispatch();
  const { updates, loading, error } = useSelector((state) => state.examupdates);

  useEffect(() => {
    dispatch(fetchExamUpdates());
  }, [dispatch]);

  return (
    <>
    
      <section className="py-16 bg-gray-50 ">
        <div className="container mx-auto px-6">
          <div className="overflow-x-auto bg-white rounded-lg shadow-md">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-green-100">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-black">
                    Exam Name
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-black">
                    Class
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-black">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-black">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {loading ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                      Loading...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-4 text-center text-red-500">
                      {error}
                    </td>
                  </tr>
                ) : updates.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                      No examination updates available.
                    </td>
                  </tr>
                ) : (
                  updates.map((exam) => (
                    <tr key={exam.id}>
                      <td className="px-6 py-4 text-[#EF4444] font-bold">{exam.name}</td>
                      <td className="px-6 py-4 text-gray-800">{exam.class}</td>
                      <td className="px-6 py-4 text-gray-800">{exam.date}</td>
                      <td className="px-6 py-4 text-gray-800">{exam.note}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
};

export default ExaminationUpdates;
