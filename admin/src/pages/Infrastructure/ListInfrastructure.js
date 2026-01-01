import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getInfrastructures, removeInfrastructure, updateInfrastructure } from "slice/infrastructureSlice";
import AdminTable from "common/AdminTable";
import { toast } from "react-toastify";

const ListInfrastructure = () => {
  const dispatch = useDispatch();
  const { data: infrastructures } = useSelector((state) => state.infrastructure);

  const [selectedInfra, setSelectedInfra] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    image: null,
    existingImage: "",
  });

  useEffect(() => {
    dispatch(getInfrastructures());
  }, [dispatch]);

  
const handleEditClick = (infra) => {
  setSelectedInfra(infra);
  setFormData({
    title: infra.title,
    image: null,
    existingImage: infra.image
      ? `${process.env.REACT_APP_BACKEND}uploads/infrastructures/${infra.image}`
      : "",
  });
  setShowModal(true);
};


  const closeModal = () => {
    setShowModal(false);
    setSelectedInfra(null);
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
    updatedData.append("title", formData.title);
    if (formData.image) updatedData.append("imageUpdate", formData.image);

    setLoading(true);
    try {
      await dispatch(updateInfrastructure({ id: selectedInfra.id, data: updatedData })).unwrap();
      toast.success("✅ Infrastructure updated successfully!");
      dispatch(getInfrastructures());
      closeModal();
    } catch (error) {
      toast.error("❌ Failed to update Infrastructure");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      dispatch(removeInfrastructure(id));
      toast.success("🗑️ Infrastructure removed!");
    }
  };

  const tableHeaders = [
    { Header: "ID", accessor: "id" },
    {
      Header: "Image",
      accessor: "image",
      Cell: ({ row }) =>
        row.original.image ? (
          <img
            src={`${process.env.REACT_APP_BACKEND}uploads/infrastructures/${row.original.image}`}
            alt={row.original.title}
            width={50}
          />
        ) : (
          "No Image"
        ),
    },
    { Header: "Title", accessor: "title" },
    {
      Header: "Actions",
      accessor: "actions",
      Cell: ({ row }) => (
        <>
          <button className="btn removebtn mx-1" onClick={() => handleRemove(row.original.id)}>
            Remove
          </button>
          <button className="btn editbtn mx-1" onClick={() => handleEditClick(row.original)}>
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
          <h4 className="text-white font-weight-bold">Infrastructure List</h4>
        </div>

        {infrastructures?.length > 0 ? (
          <AdminTable tableHeaders={tableHeaders} tableData={infrastructures} />
        ) : (
          <p className="text-white mx-4">No records found.</p>
        )}
      </div>

      {showModal && selectedInfra && (
        <>
          <div className="modal fade show d-block" tabIndex="-1" role="dialog">
            <div className="modal-dialog modal-dialog-centered" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Edit Infrastructure</h5>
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
                    className="form-control mb-2"
                    placeholder="Title"
                  />
                  <input
                    type="file"
                    name="imageUpdate"
                    onChange={handleFileChange}
                    className="form-control mb-2"
                    accept="image/*"
                  />
                  {formData.image ? (
                    <img src={URL.createObjectURL(formData.image)} alt="Preview" width={100} className="mt-2" />
                  ) : formData.existingImage ? (
                    <img src={formData.existingImage} alt="Existing" width={100} className="mt-2" />
                  ) : (
                    <p>No Image</p>
                  )}
                </div>
                <div className="modal-footer">
                  <button className="btn btn-secondary" onClick={closeModal}>
                    Close
                  </button>
                  <button className="btn btn-primary" onClick={handleSaveChanges} disabled={loading}>
                    {loading ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </>
  );
};

export default ListInfrastructure;
