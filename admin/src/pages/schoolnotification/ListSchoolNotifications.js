import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getSchoolNotifications, removeSchoolNotification, updateSchoolNotification } from "slice/schoolNotificationSlice";
import AdminTable from "common/AdminTable";
import { toast } from "react-toastify";

const ListSchoolNotifications = () => {
  const dispatch = useDispatch();
  const { data } = useSelector((state) => state.schoolNotification);

  const [selectedNotification, setSelectedNotification] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    heading: "",
    title: "",
    date: "",
  });

  // ✅ Fetch notifications on mount
  useEffect(() => {
    dispatch(getSchoolNotifications());
  }, [dispatch]);

  // ✅ Handle edit click
  const handleEditClick = (notification) => {
    setSelectedNotification(notification);
    setFormData({
      heading: notification.heading,
      title: notification.title,
      date: notification.date,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedNotification(null);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSaveChanges = async () => {
    try {
      await dispatch(updateSchoolNotification({ id: selectedNotification.id, data: formData }));
      toast.success("Notification updated successfully!");
      dispatch(getSchoolNotifications()); // refresh table
    } catch (error) {
      console.error(error);
      toast.error("Failed to update notification");
    }
    closeModal();
  };

  const tableHeaders = [
    { Header: "ID", accessor: "id" },
    { Header: "Heading", accessor: "heading" },
    { Header: "Title", accessor: "title" },
    { Header: "Date", accessor: "date" },
    {
      Header: "Actions",
      accessor: "actions",
      Cell: ({ row }) => (
        <>
          <button
            className="btn removebtn mx-1"
            onClick={() => dispatch(removeSchoolNotification(row.original.id))}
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
        <h4 className="text-white font-weight-bold">List School Notification</h4>
      </div>
        {data?.length > 0 ? (
          <AdminTable tableHeaders={tableHeaders} tableData={data} />
        ) : (
          <p>No notifications available.</p>
        )}
      </div>

      {showModal && selectedNotification && (
        <div className="modal fade show d-block" tabIndex="-1" role="dialog">
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Notification</h5>
                <button type="button" className="close" onClick={closeModal} aria-label="Close">
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>

              <div className="modal-body">
                <input
                  type="text"
                  name="heading"
                  value={formData.heading}
                  onChange={handleFormChange}
                  className="form-control mb-2"
                  placeholder="Heading"
                />
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleFormChange}
                  className="form-control mb-2"
                  placeholder="Title"
                />
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleFormChange}
                  className="form-control mb-2"
                />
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

export default ListSchoolNotifications;
