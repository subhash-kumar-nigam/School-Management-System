import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getFaqs, removeFaq, updateFaq } from 'slice/faqSlice'; 
import AdminTable from 'common/AdminTable';
import { toast } from 'react-toastify';

const ListFAQs = () => {
  const dispatch = useDispatch();

  // ✅ Safe default to avoid undefined destructuring
  const faqData = useSelector((state) => state.faqs) || { data: [], loading: false, error: null };
  const { data = [], loading, error } = faqData;

  const [selectedFaq, setSelectedFaq] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    question: '',
    answer: '',
  });

  useEffect(() => {
    dispatch(getFaqs());
  }, [dispatch]);

  const handleEditClick = (faq) => {
    setSelectedFaq(faq);
    setFormData({
      question: faq.question || '',
      answer: faq.answer || '',
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedFaq(null);
    setFormData({ question: '', answer: '' });
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSaveChanges = async () => {
    if (!selectedFaq) return;
    try {
      await dispatch(updateFaq({ id: selectedFaq.id, data: formData }));
      toast.success('FAQ updated successfully!');
      dispatch(getFaqs()); 
    } catch (err) {
      console.error('Error updating FAQ:', err);
      toast.error('Failed to update FAQ');
    }
    closeModal();
  };

  const handleRemove = async (id) => {
    try {
      await dispatch(removeFaq(id));
      toast.success('FAQ removed successfully!');
      dispatch(getFaqs());
    } catch (err) {
      console.error('Error removing FAQ:', err);
      toast.error('Failed to remove FAQ');
    }
  };

  const tableHeaders = [
    { Header: 'ID', accessor: 'id' },
    { Header: 'Question', accessor: 'question' },
    { Header: 'Answer', accessor: 'answer' },
    {
      Header: 'Actions',
      accessor: 'actions',
      Cell: ({ row }) => (
        <>
          <button
            className="btn removebtn mx-1"
            onClick={() => handleRemove(row.original.id)}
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
    <div className="container-fluid mt-5">
      <div className="mainheadig mx-4">
        <h4 className="text-white font-weight-bold">FAQs List</h4>
      </div>

      {loading && <p className="text-white mx-4">Loading FAQs...</p>}
      {error && <p className="text-red-500 mx-4">{error}</p>}

      {data.length > 0 ? (
        <AdminTable tableHeaders={tableHeaders} tableData={data} />
      ) : (
        !loading && <p className="text-gray-400 mx-4">No FAQs available.</p>
      )}

      {/* Edit Modal */}
      {showModal && selectedFaq && (
        <div className="modal fade show d-block" tabIndex="-1" role="dialog">
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit FAQ</h5>
                <button type="button" className="close" onClick={closeModal} aria-label="Close">
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>
              <div className="modal-body">
                <input
                  type="text"
                  name="question"
                  value={formData.question}
                  onChange={handleFormChange}
                  className="form-control mb-2"
                  placeholder="Question"
                />
                <textarea
                  name="answer"
                  value={formData.answer}
                  onChange={handleFormChange}
                  className="form-control mb-2"
                  placeholder="Answer"
                  rows={4}
                />
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Close</button>
                <button type="button" className="btn btn-primary" onClick={handleSaveChanges}>Save Changes</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListFAQs;
