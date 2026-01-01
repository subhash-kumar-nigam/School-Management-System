import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAcademicSections,
  removeAcademicSection,
  updateAcademicSection,
} from "slice/academicSectionSlice";
import AdminTable from "common/AdminTable";
import { toast } from "react-toastify";

const ListAcademicSection = () => {
  const dispatch = useDispatch();
  const sectionData = useSelector((state) => state.academicSection);

  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  useEffect(() => {
    dispatch(getAcademicSections());
  }, [dispatch]);

  const handleEditClick = (item) => {
    setSelected(item);
    setFormData({
      title: item.title,
      description: item.description,
    });
    setShowModal(true);
  };

  const handleSaveChanges = async () => {
    await dispatch(
      updateAcademicSection({
        id: selected.id,
        data: formData,
      })
    );
    toast.success("Academic Section updated!");
    dispatch(getAcademicSections());
    setShowModal(false);
  };

  const tableHeaders = [
    { Header: "ID", accessor: "id" },
    { Header: "Title", accessor: "title" },
    { Header: "Description", accessor: "description" },
    {
      Header: "Actions",
      Cell: ({ row }) => (
        <>
          <button
            className="btn removebtn mx-1"
            onClick={() =>
              dispatch(removeAcademicSection(row.original.id))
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
            Academic Section List
          </h4>
        </div>

        {sectionData?.data?.length > 0 && (
          <AdminTable
            tableHeaders={tableHeaders}
            tableData={sectionData.data}
          />
        )}
      </div>

      {showModal && (
        <div className="modal fade show d-block">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Edit Academic Section</h5>
                <button
                  className="close"
                  onClick={() => setShowModal(false)}
                >
                  ×
                </button>
              </div>

              <div className="modal-body">
                <label htmlFor="editTitle">Title</label>
                <input
                  id="editTitle"
                  className="form-control mb-2"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      title: e.target.value,
                    })
                  }
                />

                <label htmlFor="editDesc">Description</label>
                <textarea
                  id="editDesc"
                  rows="4"
                  className="form-control"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value,
                    })
                  }
                />
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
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

export default ListAcademicSection;
