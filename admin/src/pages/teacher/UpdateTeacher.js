import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOneTeacher, updateTeacher } from 'slice/teacherSlice';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const UpdateTeacher = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { data, loading } = useSelector((state) => state.teacher);

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    subject: '',
    classTeacher: '',
    classesTaught: '',
    totalPeriod: '',
    is_active: 1,
    photo: '',
    photoUpdate: null
  });

  useEffect(() => {
    dispatch(getOneTeacher(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (data) {
      setFormData({
        name: data.name,
        mobile: data.mobile,
        subject: data.subject,
        classTeacher: data.classTeacher,
        classesTaught: data.classesTaught,
        totalPeriod: data.totalPeriod,
        is_active: data.is_active,
        photo: data.photo,
        photoUpdate: null
      });
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formPayload = new FormData();

    // append only updated fields
    for (const key in formData) {
      if (key === 'photoUpdate' && !formData[key]) continue;
      formPayload.append(key === 'photoUpdate' ? 'photo' : key, formData[key]);
    }

    dispatch(updateTeacher({ id, data: formPayload }));
    toast.success('Teacher updated successfully!');
    navigate('/teacher/list');
  };

  const inputStyle = { height: '30px' };

  return (
    <div className='container card my-3 p-3'>
      <h5 className='text-center mb-3'>Edit Teacher</h5>
      <form onSubmit={handleSubmit}>
        <div className='row g-3'>
          {['name','mobile','subject','classTeacher','classesTaught','totalPeriod'].map((field) => (
            <div className='col-12 col-md-6' key={field}>
              <label htmlFor={field} className='form-label'>{field}</label>
              <input
                id={field}
                type={field === 'totalPeriod' ? 'number' : 'text'}
                name={field}
                className='form-control'
                value={formData[field]}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>
          ))}

          <div className='col-12 col-md-6'>
            <label htmlFor='is_active' className='form-label'>Status</label>
            <select
              id='is_active'
              name='is_active'
              value={formData.is_active}
              onChange={handleChange}
              className='form-control'
              style={inputStyle}
            >
              <option value={1}>Active</option>
              <option value={0}>Inactive</option>
            </select>
          </div>

          <div className='col-12 col-md-6'>
            <label htmlFor='photoUpdate' className='form-label'>Update Photo</label>
            <input
              id='photoUpdate'
              type='file'
              name='photoUpdate'
              className='form-control'
              onChange={handleChange}
              style={inputStyle}
            />
            {formData.photo && !formData.photoUpdate && (
              <img
                src={`${process.env.REACT_APP_BACKEND}uploads/teachers/${formData.photo}`}
                alt={formData.name || 'Teacher'}
                className='mt-2'
                style={{ height: '50px', width: '200px' }}
              />
            )}
            {formData.photoUpdate && (
              <img
                src={URL.createObjectURL(formData.photoUpdate)}
                alt={formData.name || 'Teacher preview'}
                className='mt-2'
                style={{ height: '50px', width: '200px' }}
              />
            )}
          </div>
        </div>

        <div className='mt-3 text-end'>
          <button className='btn btn-success' disabled={loading}>Update Teacher</button>
        </div>
      </form>
    </div>
  );
};

export default UpdateTeacher;
