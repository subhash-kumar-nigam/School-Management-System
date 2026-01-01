import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getHighlight, removeHighlight, updateHighlight } from "slice/highlightSlice";
import AdminTable from "common/AdminTable";
import { toast } from "react-toastify";

const ListHighlight = () => {
  const dispatch = useDispatch();
  const { data: highlightList, loading } = useSelector((state) => state.highlight);

  const [showModal, setShowModal] = useState(false);
  const [selectedHighlight, setSelectedHighlight] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: null,
    existingImage: "",
  });

  useEffect(() => {
    dispatch(getHighlight());
  }, [dispatch]);

  // Open modal for editing
  const handleEditClick = (item) => {
    setSelectedHighlight(item);
    setFormData({
      title: item.title,
      description: item.description,
      image: null,
      existingImage: `${process.env.REACT_APP_BACKEND}uploads/highlighted/${item.image}`,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedHighlight(null);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { files } = e.target;
    setFormData((prev) => ({ ...prev, image: files[0] }));
  };

  const handleSaveChanges = async () => {
    const updatedData = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (key === "image") {
        if (value) updatedData.append(key, value);
      } else if (!key.startsWith("existing")) {
        updatedData.append(key, value);
      }
    });

    try {
      await dispatch(updateHighlight({ id: selectedHighlight.id, data: updatedData })).unwrap();
      toast.success("Highlight updated successfully");
      dispatch(getHighlight());
      closeModal();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update highlight");
    }
  };

  const handleRemove = async (id) => {
    try {
      await dispatch(removeHighlight(id)).unwrap();
      toast.success("Highlight removed successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to remove highlight");
    }
  };

  const tableHeaders = [
    { Header: "ID", accessor: "id" },
    {
      Header: "Image",
      accessor: "image",
      Cell: ({ row }) => (
        <img
          src={`${process.env.REACT_APP_BACKEND}uploads/highlighted/${row.original.image}`}
          alt={row.original.title}
          width={100}
        />
      ),
    },
    { Header: "Title", accessor: "title" },
    { Header: "Description", accessor: "description" },
    {
      Header: "Actions",
      accessor: "actions",
      Cell: ({ row }) => (
        <>
          <button className="btn btn-danger mx-1" onClick={() => handleRemove(row.original.id)}>
            Remove
          </button>
          <button className="btn btn-primary mx-1" onClick={() => handleEditClick(row.original)}>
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
          <h4 className="text-white font-weight-bold">Highlight List</h4>
        </div>

        {loading ? (
          <p className="text-white mx-4">Loading highlights...</p>
        ) : highlightList?.length > 0 ? (
          <AdminTable tableHeaders={tableHeaders} tableData={highlightList} />
        ) : (
          <p className="text-white mx-4">No highlights found.</p>
        )}
      </div>

      {/* Modal */}
      {showModal && selectedHighlight && (
        <div className="modal fade show d-block" tabIndex="-1" role="dialog">
          <div className="modal-dialog modal-dialog-centered modal-lg" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Edit Highlight</h5>
                <button type="button" className="close" onClick={closeModal}>
                  <span>&times;</span>
                </button>
              </div>

              <div className="modal-body">
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleFormChange}
                  placeholder="Title"
                  className="form-control mb-2"
                />
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleFormChange}
                  placeholder="Description"
                  rows={3}
                  className="form-control mb-2"
                />

                <input
                  type="file"
                  name="image"
                  onChange={handleFileChange}
                  className="form-control mb-2"
                />

                {formData.image ? (
                  <img src={URL.createObjectURL(formData.image)} width={100} alt="preview" />
                ) : (
                  <img src={formData.existingImage} width={100} alt="existing" />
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

export default ListHighlight;
