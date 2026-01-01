import React, { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AddEvent = () => {
  const [formData, setFormData] = useState({
    heading: '',
    title: '',
    event_date: '',
    picture: null,
  });
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'picture') {
      const file = files[0];
      setFormData((prev) => ({ ...prev, picture: file }));
      setPreview(file ? URL.createObjectURL(file) : null);
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      const data = new FormData();
      data.append('heading', formData.heading);
      data.append('title', formData.title);
      data.append('event_date', formData.event_date);
      if (formData.picture) {
        data.append('picture', formData.picture);
      }

      // ✅ Use environment variable instead of localhost
      await axios.post(`${process.env.REACT_APP_BACKEND_URL}events`, data);

      toast.success('✅ Event created successfully!');

      // Reset form
      setFormData({
        heading: '',
        title: '',
        event_date: '',
        picture: null,
      });
      setPreview(null);
    } catch (error) {
      console.error(error);
      toast.error('❌ Failed to create event!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="mainheadig mx-4">
        <h4 className="text-white font-weight-bold">Add Events</h4>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="heading" className="form-label">Heading</label>
          <input
            type="text"
            className="form-control"
            id="heading"
            name="heading"
            value={formData.heading}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="title" className="form-label">Title</label>
          <input
            type="text"
            className="form-control"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="event_date" className="form-label">Event Date</label>
          <input
            type="date"
            className="form-control"
            id="event_date"
            name="event_date"
            value={formData.event_date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="picture" className="form-label">Event Image</label>
          <input
            type="file"
            className="form-control"
            id="picture"
            name="picture"
            accept="image/*"
            onChange={handleChange}
            required
          />
        </div>

        {preview && (
          <div className="mb-3">
            <p className="text-white">Preview:</p>
            <img src={preview} alt="preview" width={150} className="rounded" />
          </div>
        )}

        <button type="submit" className="btn btn-lg addbtn" disabled={loading}>
          {loading ? 'Adding...' : 'Add Event'}
        </button>
      </form>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default AddEvent;
