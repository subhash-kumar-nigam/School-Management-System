import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOneFaq, updateFaq } from 'slice/faqSlice'; // ✅ faq slice import
import { toast } from 'react-toastify';
import { useParams, useNavigate } from 'react-router-dom';

const UpdateFaq = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, data } = useSelector((state) => state.faqs);

  const [formData, setFormData] = useState({
    question: '',
    answer: '',
  });

  // ✅ Fetch FAQ by ID
  useEffect(() => {
    dispatch(getOneFaq(id));
  }, [dispatch, id]);

  // ✅ Fill formData after API response
  useEffect(() => {
    if (Object.keys(data).length > 0) {
      setFormData(data);
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(updateFaq({ id, data: formData }));
      toast.success('FAQ updated successfully!');
      navigate('/faqs/list');
    } catch (error) {
      console.error('Error updating FAQ:', error.message);
      toast.error('Failed to update FAQ');
    }
  };

  return (
    <div className="container card my-5">
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-sm-12 mt-2">
            <label htmlFor="question">Question</label>
            <input
              type="text"
              id="question"
              name="question"
              value={formData.question}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-sm-12 mt-2">
            <label htmlFor="answer">Answer</label>
            <textarea
              id="answer"
              name="answer"
              value={formData.answer}
              className="form-control"
              rows="4"
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="mt-3 text-right">
          <button className="btn btn-success" disabled={loading}>
            Update FAQ
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateFaq;
