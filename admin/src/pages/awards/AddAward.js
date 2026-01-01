import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { addAward } from 'slice/awardSlice';

const AddAward = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        year: '',
        image: null,
    });

    const dispatch = useDispatch();
    const { loading } = useSelector((state) => state.award); // ✅ awards ka slice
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
            dispatch(addAward(formDataToSend));
            toast.success('Award added successfully!');
            navigate('/awards/list');
            setFormData({
                title: '',
                description: '',
                year: '',
                image: null,
            });
        } catch (error) {
            console.error('Error adding award:', error.message);
            toast.error('Failed to add award');
        }
    };

    return (
        <div className='container-fluid mt-5'>
            <div className='mainheadig mx-4'>
                <h4 className='text-white font-weight-bold'>Add Award</h4>
            </div>
            <form onSubmit={handleSubmit}>
                <div className='row mx-4'>
                    <div className='col-sm-12 mt-4'>
                        <label htmlFor='title' className='adminlables'>Award Title</label>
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
                        <label htmlFor='description' className='adminlables'>Description</label>
                        <textarea
                            id='description'
                            name='description'
                            value={formData.description}
                            className='form-control'
                            onChange={handleChange}
                            rows="3"
                        />
                    </div>

                    <div className='col-sm-12 mt-4'>
                        <label htmlFor='year' className='adminlables'>Year</label>
                        <input
                            type='number'
                            id='year'
                            name='year'
                            value={formData.year}
                            className='form-control'
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className='col-sm-12 mt-4'>
                        <label htmlFor='image' className='adminlables'>Image</label>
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
                    <button className='btn btn-lg addbtn' disabled={loading}>Add Award</button>
                </div>
            </form>
        </div>
    );
};

export default AddAward;
