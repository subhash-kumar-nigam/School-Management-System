import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addSyllabus } from 'slice/syllabusSlice';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const AddSyllabus = () => {
  const [formData, setFormData] = useState({
    class: '',
    subject1: '',
    subject2: '',
    subject3: '',
    subject4: '',
    subject5: '',
    subject6: '',
  });

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.syllabus);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.class) {
      toast.error('Class is required!');
      return;
    }
    dispatch(addSyllabus(formData));
    toast.success('Syllabus added!');
    navigate('/syllabus/list');
  };

  return (
    <div className="container-fluid mt-5">
    <div className='mainheadig mx-4'>
        <h4 className='text-white font-weight-bold'>Add Syllabus</h4>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-sm-6 mt-2">
            <label htmlFor="class">Class</label>
            <input
              type="text"
              id="class"
              name="class"
              value={formData.class}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="col-sm-6 mt-2">
              <label htmlFor={`subject${i}`}>Subject {i}</label>
              <input
                type="text"
                id={`subject${i}`}
                name={`subject${i}`}
                value={formData[`subject${i}`]}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
          ))}
        </div>
        <div className="mt-3 text-right">
          <button className="btn btn-danger" disabled={loading}>
            Add Syllabus
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddSyllabus;
