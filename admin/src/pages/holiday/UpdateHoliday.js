import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOneHoliday, updateHoliday } from 'slice/holidaySlice';
import { toast } from 'react-toastify';
import { useParams, useNavigate } from 'react-router-dom';

const UpdateHoliday = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, data } = useSelector((state) => state.holiday);

    const [formData, setFormData] = useState({
        title: '',
        duration: '',
        teacher: '',
        student: ''
    });

    // ✅ Fetch holiday by ID
    useEffect(() => {
        dispatch(getOneHoliday(id));
    }, [dispatch, id]);

    // ✅ Fill formData after API response
    useEffect(() => {
        if (Object.keys(data).length > 0) {
            setFormData(data);
        }
    }, [data]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await dispatch(updateHoliday({ id, data: formData }));
            toast.success('Holiday updated successfully!');
            navigate('/holidays');
        } catch (error) {
            console.error('Error updating holiday:', error.message);
            toast.error('Failed to update holiday');
        }
    };

    return (
        <div className='container card my-5'>
            <form onSubmit={handleSubmit}>
                <div className='row'>
                    <div className='col-sm-6 mt-2'>
                        <label htmlFor='title'>Title</label>
                        <input
                            type='text'
                            id='title'
                            name='title'
                            defaultValue={formData.title}
                            className='form-control'
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className='col-sm-6 mt-2'>
                        <label htmlFor='duration'>Duration</label>
                        <input
                            type='text'
                            id='duration'
                            name='duration'
                            defaultValue={formData.duration}
                            className='form-control'
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className='col-sm-6 mt-2'>
                        <label htmlFor='teacher'>Teacher</label>
                        <input
                            type='text'
                            id='teacher'
                            name='teacher'
                            defaultValue={formData.teacher}
                            className='form-control'
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className='col-sm-6 mt-2'>
                        <label htmlFor='student'>Student</label>
                        <input
                            type='text'
                            id='student'
                            name='student'
                            defaultValue={formData.student}
                            className='form-control'
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className='mt-3 text-right'>
                    <button className='btn btn-success' disabled={loading}>
                        Update Holiday
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UpdateHoliday;
