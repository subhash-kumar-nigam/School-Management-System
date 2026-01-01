import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOneNews, updateNews } from 'slice/newsSlice';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const UpdateNews = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { data, loading } = useSelector((state) => state.news);

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    publishedDate: '',
    image: null,
    existingImage: '',
  });

  useEffect(() => {
    dispatch(getOneNews(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (data) {
      setFormData({
        title: data.title || '',
        content: data.content || '',
        publishedDate: data.publishedDate || '',
        image: null,
        existingImage: `${process.env.REACT_APP_BACKEND}news/${data.image}`,
      });
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, type, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formPayload = new FormData();
    formPayload.append('title', formData.title);
    formPayload.append('content', formData.content);
    formPayload.append('publishedDate', formData.publishedDate);
    if (formData.image) {
      formPayload.append('image', formData.image);
    }

    try {
      await dispatch(updateNews({ id, data: formPayload })).unwrap();
      toast.success('News updated successfully!');
      navigate('/news');
    } catch (err) {
      toast.error('Failed to update news');
    }
  };

  return (
    <div className='container card my-5'>
      <h4 className='text-center mb-4'>Update News</h4>
      <form onSubmit={handleSubmit}>
        <div className='row'>
          <div className='col-md-12 mt-2'>
            <label htmlFor='title'>Title</label>
            <input id='title' type='text' name='title' className='form-control' value={formData.title} onChange={handleChange} required />
          </div>

          <div className='col-md-12 mt-2'>
            <label htmlFor='content'>Content</label>
            <textarea id='content' name='content' rows='5' className='form-control' value={formData.content} onChange={handleChange} required />
          </div>

          <div className='col-md-6 mt-3'>
            <label htmlFor='publishedDate'>Published Date</label>
            <input id='publishedDate' type='date' name='publishedDate' className='form-control' value={formData.publishedDate} onChange={handleChange} required />
          </div>

          <div className='col-md-6 mt-3'>
            <label htmlFor='image'>Update Image</label>
            <input id='image' type='file' name='image' className='form-control' accept='image/*' onChange={handleChange} />
            {formData.image ? (
              <img src={URL.createObjectURL(formData.image)} alt='Preview' className='mt-2' height='100' />
            ) : (
              <img src={formData.existingImage} alt='Existing' className='mt-2' height='100' />
            )}
          </div>
        </div>

        <div className='mt-4 text-end'>
          <button className='btn btn-success' type='submit' disabled={loading}>Update News</button>
        </div>
      </form>
    </div>
  );
};

export default UpdateNews;
