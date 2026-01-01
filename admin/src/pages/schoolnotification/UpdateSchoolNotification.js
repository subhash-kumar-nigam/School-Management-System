import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOneSchoolNotification, updateSchoolNotification } from 'slice/schoolNotificationSlice';
import { toast } from 'react-toastify';
import { useParams, useNavigate } from 'react-router-dom';

const UpdateSchoolNotification = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, data } = useSelector((state) => state.schoolnotification);

  const [formData, setFormData] = useState({
    heading: '',
    title: '',
    date: ''
  });

  // Fetch notification by ID
  useEffect(() => {
    dispatch(getOneSchoolNotification(id));
  }, [dispatch, id]);

  // Fill formData after API response
  useEffect(() => {
    if (Object.keys(data).length > 0) {
      setFormData({
        heading: data.heading || '',
        title: data.title || '',
        date: data.date || ''
      });
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.heading || !formData.title || !formData.date) {
      toast.error('Please fill all required fields!');
      return;
    }

    try {
      await dispatch(updateSchoolNotification({ id, data: formData }));
      toast.success('School notification updated successfully!');
      navigate('/schoolnotifications/list');
    } catch (error) {
      console.error('Error updating notification:', error);
      toast.error('Failed to update notification');
    }
  };

  return (
    <div className="container card my-5">
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-sm-12 mt-2">
            <label htmlFor="heading">Heading</label>
            <input
              type="text"
              id="heading"
              name="heading"
              value={formData.heading}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="col-sm-12 mt-2">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="col-sm-12 mt-2">
            <label htmlFor="date">Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
        </div>

        <div className="mt-3 text-right">
          <button className="btn btn-success" disabled={loading}>
            Update Notification
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateSchoolNotification;
