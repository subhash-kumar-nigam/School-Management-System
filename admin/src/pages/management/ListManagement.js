import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  getManagement,
  removeManagement,
  updateManagement,
} from "slice/managementSlice";
import AdminTable from "common/AdminTable";
import { toast } from "react-toastify";

const ListManagement = () => {
  const dispatch = useDispatch();
  const managementData = useSelector((state) => state.management);

  const [selectedMember, setSelectedMember] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    description: "",
    image: null,
    preview: "",
  });

  useEffect(() => {
    dispatch(getManagement());
  }, [dispatch]);

  // ================= Edit Click =================
  const handleEditClick = (member) => {
    setSelectedMember(member);
    setFormData({
      name: member.name,
      title: member.title,
      description: member.description,
      image: null,
      preview: `${process.env.REACT_APP_BACKEND}uploads/managements/${member.image}`,
    });
    setShowModal(true);
  };

  // ================= Close Modal =================
  const closeModal = () => {
    setShowModal(false);
    setSelectedMember(null);
  };

  // ================= Input Change =================
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files) {
      setFormData((prev) => ({
        ...prev,
        image: files[0],
        preview: URL.createObjectURL(files[0]),
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // ================= Save Changes =================
  const handleSaveChanges = async () => {
    const data = new FormData();
    data.append("name", formData.name);
    data.append("title", formData.title);
    data.append("description", formData.description);
    if (formData.image) data.append("image", formData.image);

    try {
      await dispatch(
        updateManagement({ id: selectedMember.id, data })
      );
      toast.success("Management updated successfully");
      dispatch(getManagement());
      closeModal();
    } catch (err) {
      toast.error("Failed to update management");
    }
  };

  // ================= Table Headers =================
  const tableHeaders = [
    { Header: "ID", accessor: "id" },
    {
      Header: "Image",
      accessor: "image",
      Cell: ({ row }) => (
        <img
          src={`${process.env.REACT_APP_BACKEND}uploads/managements/${row.original.image}`}
          width={80}
          alt="img"
        />
      ),
    },
    { Header: "Name", accessor: "name" },
    { Header: "Title", accessor: "title" },
    { Header: "Description", accessor: "description" },
    {
      Header: "Actions",
      accessor: "actions",
      Cell: ({ row }) => (
        <>
          <button
            className="btn removebtn mx-1"
            onClick={() => dispatch(removeManagement(row.original.id))}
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
            Management List
          </h4>
        </div>

        {managementData?.data?.length > 0 && (
          <AdminTable
            tableHeaders={tableHeaders}
            tableData={managementData.data}
          />
        )}
      </div>

      {/* ================= Modal ================= */}
      {showModal && selectedMember && (
        <div className="modal fade show d-block">
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Edit Management</h5>
                <button className="close" onClick={closeModal}>
                  &times;
                </button>
              </div>

              <div className="modal-body">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-control mb-2"
                  placeholder="Name"
                />

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="form-control mb-2"
                  placeholder="Title"
                />

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="form-control mb-2"
                  rows={4}
                  placeholder="Description"
                />

                <input
                  type="file"
                  name="image"
                  onChange={handleChange}
                  className="form-control mb-2"
                />

                {formData.preview && (
                  <img src={formData.preview} width={120} alt="preview" />
                )}
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={closeModal}
                >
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

export default ListManagement;
