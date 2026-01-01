import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOneSyllabus, updateSyllabus } from 'slice/syllabusSlice';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const UpdateSyllabus = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data } = useSelector((state) => state.syllabus);
  const [formData, setFormData] = useState({
    class: '',
    subject1: '',
    subject2: '',
    subject3: '',
    subject4: '',
    subject5: '',
    subject6: '',
  });

  useEffect(() => {
    if (id) dispatch(getOneSyllabus(id));
  }, [dispatch, id]);

  useEffect(() => {
    const syllabus = data.find((item) => item.id === parseInt(id));
    if (syllabus) setFormData(syllabus);
  }, [data, id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateSyllabus({ id, data: formData }));
    toast.success('Syllabus updated successfully!');
    navigate('/syllabus/list');
  };

  return (
    <div className="container-fluid mt-5">
      <h4 className="text-white font-weight-bold">Update Syllabus</h4>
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
          {[1, 2, 3, 4, 5, 6].map((i) => (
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
          <button className="btn btn-primary">Update Syllabus</button>
        </div>
      </form>
    </div>
  );
};

export default UpdateSyllabus;
