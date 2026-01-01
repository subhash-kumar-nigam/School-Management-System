import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getEvent, removeEvent, updateEvent } from "slice/eventSlice";
import AdminTable from "common/AdminTable";
import { toast } from "react-toastify";

const ListEvent = () => {
  const dispatch = useDispatch();
  const { data: eventList } = useSelector((state) => state.event);

  const [showModal, setShowModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [formData, setFormData] = useState({
    heading: "",
    event_date: "",
    title: "",
    picture: null,
    existingpicture: "",
  });

  useEffect(() => {
    dispatch(getEvent());
  }, [dispatch]);

  // ✅ Edit button click
  const handleEditClick = (event) => {
    setSelectedEvent(event);
    setFormData({
      heading: event.heading,
      event_date: event.event_date,
      title: event.title,
      picture: null,
      existingpicture: `${process.env.REACT_APP_BACKEND}uploads/events/${event.picture}`,
    });
    setShowModal(true);
  };

  // ✅ Close modal
  const closeModal = () => {
    setShowModal(false);
    setSelectedEvent(null);
  };

  // ✅ Handle text input change
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Handle file input change
  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData((prev) => ({ ...prev, [name]: files[0] }));
  };

  // ✅ Save changes
  const handleSaveChanges = async () => {
    const updatedData = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (key === "picture") {
        if (value) updatedData.append(key, value);
      } else if (!key.startsWith("existing")) {
        updatedData.append(key, value);
      }
    });

    try {
      await dispatch(updateEvent({ id: selectedEvent.id, data: updatedData }));
      toast.success("Event updated successfully");
      dispatch(getEvent());
      closeModal();
    } catch (err) {
      toast.error("Failed to update event");
    }
  };

  // ✅ Table Headers
  const tableHeaders = [
    { Header: "ID", accessor: "id" },
    {
      Header: "Picture",
      accessor: "picture",
      Cell: ({ row }) => (
        <img
          src={`${process.env.REACT_APP_BACKEND}uploads/events/${row.original.picture}`}
          alt={row.original.title}
          width={100}
        />
      ),
    },
    { Header: "Heading", accessor: "heading" },
    { Header: "Event Date", accessor: "event_date" },
    { Header: "Title", accessor: "title" },
    {
      Header: "Actions",
      accessor: "actions",
      Cell: ({ row }) => (
        <>
          <button
            className="btn btn-danger mx-1"
            onClick={() => dispatch(removeEvent(row.original.id))}
          >
            Remove
          </button>
          <button
            className="btn btn-primary mx-1"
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
         <div className='mainheadig mx-4'>
                <h4 className='text-white font-weight-bold'>Event List</h4>
            </div>
        {eventList?.length > 0 && (
          <AdminTable tableHeaders={tableHeaders} tableData={eventList} />
        )}
      </div>

      {/* ✅ Modal */}
      {showModal && selectedEvent && (
        <div className="modal fade show d-block" tabIndex="-1" role="dialog">
          <div
            className="modal-dialog modal-dialog-centered modal-lg"
            role="document"
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5>Edit Event</h5>
                <button type="button" className="close" onClick={closeModal}>
                  <span>&times;</span>
                </button>
              </div>

              <div className="modal-body">
                {["heading", "event_date", "title"].map((field) => (
                  <input
                    key={field}
                    type={field === "event_date" ? "date" : "text"}
                    name={field}
                    value={formData[field]}
                    onChange={handleFormChange}
                    placeholder={field}
                    className="form-control mb-2"
                  />
                ))}

                {/* ✅ File Upload */}
                <input
                  type="file"
                  name="picture"
                  onChange={handleFileChange}
                  className="form-control mb-2"
                />

                {/* ✅ Image Preview */}
                {formData.picture ? (
                  <img
                    src={URL.createObjectURL(formData.picture)}
                    width={100}
                    alt="preview"
                  />
                ) : (
                  <img
                    src={formData.existingpicture}
                    width={100}
                    alt="existing"
                  />
                )}
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={closeModal}>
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

export default ListEvent;
