import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  getExamupdates, 
  removeExamupdate, 
  updateExamupdate 
} from 'slice/examupdateSlice';
import AdminTable from 'common/AdminTable';
import { toast } from 'react-toastify';

const ListExamUpdates = () => {
  const dispatch = useDispatch();
  const examData = useSelector((state) => state.examupdate);

  const [selectedExam, setSelectedExam] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    class: '',
    date: '',
    note: '',
  });

  useEffect(() => {
    dispatch(getExamupdates());
  }, [dispatch]);

  const handleEditClick = (exam) => {
    setSelectedExam(exam);
    setFormData({
      name: exam.name,
      class: exam.class,
      date: exam.date,
      note: exam.note || '',
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedExam(null);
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
      await dispatch(updateExamupdate({ id: selectedExam.id, data: formData }));
      toast.success('Exam update modified successfully!');
      dispatch(getExamUpdates()); // refresh after update
    } catch (error) {
      console.error('Error updating exam update:', error);
      toast.error('Failed to update exam update');
    }
    closeModal();
  };

  const tableHeaders = [
    { Header: 'ID', accessor: 'id' },
    { Header: 'Exam Name', accessor: 'name' },
    { Header: 'Class', accessor: 'class' },
    { Header: 'Date', accessor: 'date' },
    { Header: 'Note', accessor: 'note' },
    {
      Header: 'Actions',
      accessor: 'actions',
      Cell: ({ row }) => (
        <>
          <button
            className="btn removebtn mx-1"
            onClick={() => dispatch(removeExamupdate(row.original.id))}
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
          <h4 className="text-white font-weight-bold">Exam Updates List</h4>
        </div>

        {examData?.data?.length > 0 && (
          <AdminTable tableHeaders={tableHeaders} tableData={examData.data} />
        )}
      </div>

      {showModal && selectedExam && (
        <div className="modal fade show d-block" tabIndex="-1" role="dialog">
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Exam Update</h5>
                <button type="button" className="close" onClick={closeModal} aria-label="Close">
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>

              <div className="modal-body">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  className="form-control mb-2"
                  placeholder="Exam Name"
                />
                <input
                  type="text"
                  name="class"
                  value={formData.class}
                  onChange={handleFormChange}
                  className="form-control mb-2"
                  placeholder="Class"
                />
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleFormChange}
                  className="form-control mb-2"
                />
                <textarea
                  name="note"
                  value={formData.note}
                  onChange={handleFormChange}
                  className="form-control mb-2"
                  placeholder="Note (optional)"
                  rows="3"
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

export default ListExamUpdates;
