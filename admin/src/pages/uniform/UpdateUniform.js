import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOneUniform, updateUniform } from 'slice/uniformSlice';
import { toast } from 'react-toastify';
import { useParams, useNavigate } from 'react-router-dom';

const UpdateUniform = () => {
    const { id } = useParams(); 
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, data } = useSelector((state) => state.uniform);

    const [formData, setFormData] = useState({
        class_name: '',
        days: '',
        person: 'boys',
        title: '',
        image: null
    });

    useEffect(() => {
        dispatch(getOneUniform(id));
    }, [dispatch, id]);

    useEffect(() => {
        if (Object.keys(data).length > 0) {
            setFormData({
                class_name: data.class_name,
                days: data.days,
                person: data.person,
                title: data.title,
                image: data.image
            });
        }
    }, [data]);

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'file' ? e.target.files[0] : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const formDataToSend = new FormData();
            formDataToSend.append('class_name', formData.class_name);
            formDataToSend.append('days', formData.days);
            formDataToSend.append('person', formData.person);
            formDataToSend.append('title', formData.title);
            if (formData.image instanceof File) {
                formDataToSend.append('image', formData.image);
            }

            await dispatch(updateUniform({ id, data: formDataToSend }));
            toast.success('Uniform updated successfully!');
            navigate('/uniforms/list');
        } catch (error) {
            console.error('Error updating uniform:', error.message);
            toast.error('Failed to update uniform');
        }
    };

    return (
        <div className='container card my-5'>
            <form onSubmit={handleSubmit}>
                <div className='row'>
                    <div className='col-sm-6 mt-2'>
                        <label htmlFor='class_name'>Class Name</label>
                        <input 
                            type='text' 
                            id='class_name' 
                            name='class_name' 
                            value={formData.class_name} 
                            className='form-control' 
                            onChange={handleChange} 
                        />
                    </div>

                    <div className='col-sm-6 mt-2'>
                        <label htmlFor='days'>Days</label>
                        <input 
                            type='text' 
                            id='days' 
                            name='days' 
                            value={formData.days} 
                            className='form-control' 
                            onChange={handleChange} 
                        />
                    </div>

                    <div className='col-sm-6 mt-2'>
                        <label htmlFor='person'>Person</label>
                        <select
                            id='person'
                            name='person'
                            value={formData.person}
                            className='form-control'
                            onChange={handleChange}
                        >
                            <option value='boys'>Boys</option>
                            <option value='girls'>Girls</option>
                        </select>
                    </div>

                    <div className='col-sm-6 mt-2'>
                        <label htmlFor='title'>Title</label>
                        <input 
                            type='text' 
                            id='title' 
                            name='title' 
                            value={formData.title} 
                            className='form-control' 
                            onChange={handleChange} 
                        />
                    </div>

                    <div className='col-sm-12 mt-2'>
                        <label htmlFor='image'>Image</label>
                        <input 
                            type='file' 
                            id='image' 
                            name='image' 
                            className='form-control' 
                            onChange={handleChange} 
                            accept='image/*'
                        />
                    </div>

                    <div className='col-sm-4 mt-3'>
                        {formData.image && !(formData.image instanceof File) && (
                            <img 
                                src={`${process.env.REACT_APP_BACKEND}uploads/uniforms/${formData.image}`} 
                                alt='Uniform' 
                                width={120} 
                            />
                        )}
                        {formData.image instanceof File && (
                            <img 
                                src={URL.createObjectURL(formData.image)} 
                                alt='Preview' 
                                width={120} 
                            />
                        )}
                    </div>
                </div>

                <div className='mt-3 text-right'>
                    <button className='btn btn-success' disabled={loading}>
                        Update Uniform
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UpdateUniform;
