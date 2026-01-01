import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { addTeacher } from 'slice/teacherSlice';

const AddTeacher = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    subject: '',
    classTeacher: '',
    classesTaught: '',
    totalPeriod: '',
    photo: null
  });

  const dispatch = useDispatch();
  const { loading, error, success } = useSelector((state) => state.teacher);
  const navigate = useNavigate();

  useEffect(() => {
    if (success) {
      toast.success('Teacher added successfully!');
      navigate('/teacher/list'); 
    }
    if (error) toast.error(error);
  }, [success, error, navigate]);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const requiredFields = ['name', 'mobile', 'subject', 'classTeacher', 'classesTaught', 'totalPeriod'];
    for (let field of requiredFields) {
      if (!formData[field]) {
        toast.error(`${field.charAt(0).toUpperCase() + field.slice(1)} is required`);
        return;
      }
    }

    const dataToSend = new FormData();
    Object.entries(formData).forEach(([key, val]) => {
      if (val !== null && val !== '') dataToSend.append(key, val);
    });

    dispatch(addTeacher(dataToSend));
  };

  return (
    <div className="container-fluid mt-5">
      <div className="mainheadig mx-4">
        <h4 className="text-white font-weight-bold">Add Teacher</h4>
      </div>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="row mx-4">
          {[
            { label: 'Name', name: 'name', type: 'text' },
            { label: 'Mobile', name: 'mobile', type: 'text' },
            { label: 'Subject', name: 'subject', type: 'text' },
            { label: 'Class Teacher', name: 'classTeacher', type: 'text' },
            { label: 'Classes Taught', name: 'classesTaught', type: 'text' },
            { label: 'Total Period', name: 'totalPeriod', type: 'number' }
          ].map(({ label, name, type }) => (
            <div className="col-sm-6 mt-4" key={name}>
              <label className="adminlables" htmlFor={name}>{label}</label>
              <input
                type={type}
                name={name}
                id={name}
                value={formData[name]}
                className="form-control"
                onChange={handleChange}
                required
              />
            </div>
          ))}

          {/* Photo */}
          <div className="col-sm-6 mt-4">
            <label className="adminlables" htmlFor="photo">Photo</label>
            <input
              type="file"
              name="photo"
              id="photo"
              className="form-control filebg"
              onChange={handleChange}
              accept="image/*"
            />
          </div>
        </div>

        <div className="mt-5 text-right mx-4">
          <button className="btn btn-lg addbtn" disabled={loading}>
            {loading ? 'Adding...' : 'Add'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTeacher;
