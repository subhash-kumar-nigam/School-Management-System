import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { addUniform } from 'slice/uniformSlice'; // make sure slice exists

const AddUniform = () => {
    const [formData, setFormData] = useState({
        class_name: '',
        days: '',
        person: 'boys', // default
        title: '',
        image: null,
    });

    const dispatch = useDispatch();
    const { loading } = useSelector((state) => state.uniform); // ✅ uniforms slice
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: type === 'file' ? e.target.files[0] : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formDataToSend = new FormData();
        for (const key in formData) {
            formDataToSend.append(key, formData[key]);
        }

        try {
            dispatch(addUniform(formDataToSend));
            toast.success('Uniform added successfully!');
            navigate('/uniforms/list');
            setFormData({
                class_name: '',
                days: '',
                person: 'boys',
                title: '',
                image: null,
            });
        } catch (error) {
            console.error('Error adding uniform:', error.message);
            toast.error('Failed to add uniform');
        }
    };

    return (
        <div className='container-fluid mt-5'>
            <div className='mainheadig mx-4'>
                <h4 className='text-white font-weight-bold'>Add Uniform</h4>
            </div>
            <form onSubmit={handleSubmit}>
                <div className='row mx-4'>
                    <div className='col-sm-12 mt-4'>
                        <label htmlFor='class_name'>Class Name</label>
                        <input
                            type='text'
                            id='class_name'
                            name='class_name'
                            value={formData.class_name}
                            className='form-control'
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className='col-sm-12 mt-4'>
                        <label htmlFor='days'>Days</label>
                        <input
                            type='text'
                            id='days'
                            name='days'
                            value={formData.days}
                            className='form-control'
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className='col-sm-12 mt-4'>
                        <label htmlFor='person'>Person</label>
                        <select
                            id='person'
                            name='person'
                            className='form-control'
                            value={formData.person}
                            onChange={handleChange}
                            required
                        >
                            <option value='boys'>Boys</option>
                            <option value='girls'>Girls</option>
                        </select>
                    </div>

                    <div className='col-sm-12 mt-4'>
                        <label htmlFor='title'>Title</label>
                        <input
                            type='text'
                            id='title'
                            name='title'
                            value={formData.title}
                            className='form-control'
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className='col-sm-12 mt-4'>
                        <label htmlFor='image'>Image</label>
                        <input
                            type='file'
                            id='image'
                            name='image'
                            className='form-control btn-block filebg'
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className='mt-5 text-right mx-4'>
                    <button className='btn btn-lg addbtn' disabled={loading}>Add Uniform</button>
                </div>
            </form>
        </div>
    );
};

export default AddUniform;
