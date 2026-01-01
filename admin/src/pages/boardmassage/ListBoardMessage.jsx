import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getBoardMessages,
  removeBoardMessage,
  updateBoardMessage,
} from "slice/boardMessageSlice";
import AdminTable from "common/AdminTable";
import { toast } from "react-toastify";

// ✅ Backend base URL for images
const BASE_URL = process.env.REACT_APP_BACKEND;

const ListBoardMessage = () => {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((state) => state.boardMessage);

  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  // ================= FETCH LIST =================
  useEffect(() => {
    dispatch(getBoardMessages());
  }, [dispatch]);

  // ================= EDIT =================
  const handleEditClick = (row) => {
    setSelected(row);
    setFormData({
      name: row.name || "",
      description: row.description || "",
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelected(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = async () => {
    try {
      await dispatch(
        updateBoardMessage({
          id: selected.id,
          data: formData,
        })
      );
      toast.success("Board message updated successfully!");
      dispatch(getBoardMessages());
    } catch (error) {
      toast.error("Failed to update board message");
    }
    closeModal();
  };

  // ================= TABLE =================
  const tableHeaders = [
    { Header: "ID", accessor: "id" },
    { Header: "Name", accessor: "name" },
    { Header: "Description", accessor: "description" },
    {
      Header: "Image",
      accessor: "image",
      Cell: ({ value }) =>
        value ? (
          <img
            src={`${BASE_URL}uploads/boardMessages/${value}`}
            alt="Board"
            width="60"
            height="60"
            style={{
              objectFit: "cover",
              borderRadius: "6px",
              border: "1px solid #ddd",
            }}
          />
        ) : (
          "—"
        ),
    },
    {
      Header: "Actions",
      Cell: ({ row }) => (
        <>
          <button
            className="btn removebtn mx-1"
            onClick={() => dispatch(removeBoardMessage(row.original.id))}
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
            Board Messages List
          </h4>
        </div>

        {!loading && data?.length > 0 && (
          <AdminTable tableHeaders={tableHeaders} tableData={data} />
        )}
      </div>

      {/* ================= EDIT MODAL ================= */}
      {showModal && selected && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">Edit Board Message</h5>
                <button className="close" onClick={closeModal}>
                  <span>&times;</span>
                </button>
              </div>

              <div className="modal-body">
                {/* Name */}
                <div className="form-group mb-3">
                  <label htmlFor="bm_name">Name</label>
                  <input
                    id="bm_name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                {/* Description */}
                <div className="form-group mb-3">
                  <label htmlFor="bm_description">Description</label>
                  <textarea
                    id="bm_description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="form-control"
                    rows="3"
                  />
                </div>

                {/* Image Preview */}
                {selected.image && (
                  <div className="mt-2">
                   <p className="font-weight-bold mb-1">Current Image</p>
                    <br />
                    <img
                      src={`${BASE_URL}uploads/boardMessages/${selected.image}`}
                      alt="preview"
                      width="120"
                      style={{
                        borderRadius: "6px",
                        border: "1px solid #ddd",
                      }}
                    />
                  </div>
                )}
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={closeModal}>
                  Close
                </button>
                <button
                  className="btn btn-primary"
                  onClick={handleSaveChanges}
                >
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

export default ListBoardMessage;
