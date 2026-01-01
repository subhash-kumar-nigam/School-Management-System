import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAcademicCalendars,
  removeAcademicCalendar,
  updateAcademicCalendar,
} from "slice/academicCalendarSlice";
import AdminTable from "common/AdminTable";
import { toast } from "react-toastify";

const ListAcademicCalendar = () => {
  const dispatch = useDispatch();
  const calendarData = useSelector((state) => state.academicCalendar);

  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    month: "",
    title1: "",
    title2: "",
    title3: "",
  });

  useEffect(() => {
    dispatch(getAcademicCalendars());
  }, [dispatch]);

  const handleEditClick = (item) => {
    setSelected(item);
    setFormData(item);
    setShowModal(true);
  };

  const handleSaveChanges = async () => {
    await dispatch(updateAcademicCalendar({ id: selected.id, data: formData }));
    toast.success("Academic Calendar updated!");
    dispatch(getAcademicCalendars());
    setShowModal(false);
  };

  const tableHeaders = [
    { Header: "ID", accessor: "id" },
    { Header: "Month", accessor: "month" },
    { Header: "Title 1", accessor: "title1" },
    { Header: "Title 2", accessor: "title2" },
    { Header: "Title 3", accessor: "title3" },
    {
      Header: "Actions",
      Cell: ({ row }) => (
        <>
          <button
            className="btn removebtn mx-1"
            onClick={() =>
              dispatch(removeAcademicCalendar(row.original.id))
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
            Academic Calendar List
          </h4>
        </div>

        {calendarData?.data?.length > 0 && (
          <AdminTable
            tableHeaders={tableHeaders}
            tableData={calendarData.data}
          />
        )}
      </div>

      {showModal && (
        <div className="modal fade show d-block">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Edit Academic Calendar</h5>
                <button className="close" onClick={() => setShowModal(false)}>
                  ×
                </button>
              </div>

              <div className="modal-body">
                {["month", "title1", "title2", "title3"].map((f) => (
                  <input
                    key={f}
                    name={f}
                    value={formData[f] || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, [f]: e.target.value })
                    }
                    className="form-control mb-2"
                    placeholder={f}
                  />
                ))}
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Close
                </button>
                <button className="btn btn-primary" onClick={handleSaveChanges}>
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ListAcademicCalendar;
