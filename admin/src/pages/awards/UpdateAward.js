import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOneAward, updateAward } from 'slice/awardSlice';
import { toast } from 'react-toastify';
import { useParams, useNavigate } from 'react-router-dom';

const UpdateAward = () => {
    const { id } = useParams(); 
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, data } = useSelector((state) => state.award);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        year: '',
        image: null,
        imageUpdate: null
    });

    useEffect(() => {
        dispatch(getOneAward(id));
    }, [dispatch, id]);

    useEffect(() => {
        if (Object.keys(data).length > 0) {
            setFormData(data);
        }
    }, [data]);

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: type === 'file' ? e.target.files[0] : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const formDataToSend = new FormData();
            for (const key in formData) {
                formDataToSend.append(key, formData[key]);
            }

            await dispatch(updateAward({ id, data: formDataToSend }));
            toast.success('Award updated successfully!');
            navigate('/awards/list');
        } catch (error) {
            console.error('Error updating award:', error.message);
            toast.error('Failed to update award');
        }
    };

    return (
        <div className='container card my-5'>
            <form onSubmit={handleSubmit}>
                <div className='row'>
                    <div className='col-sm-4 mt-2'>
                        <label htmlFor='title'>Title</label>
                        <input 
                            type='text' 
                            id='title' 
                            name='title' 
                            defaultValue={formData.title} 
                            className='form-control' 
                            onChange={handleChange} 
                        />
                    </div>

                    <div className='col-sm-4 mt-2'>
                        <label htmlFor='year'>Year</label>
                        <input 
                            type='number' 
                            id='year' 
                            name='year' 
                            defaultValue={formData.year} 
                            className='form-control' 
                            onChange={handleChange} 
                        />
                    </div>

                    <div className='col-sm-4 mt-2'>
                        <label htmlFor='description'>Description</label>
                        <input 
                            type='text' 
                            id='description' 
                            name='description' 
                            defaultValue={formData.description} 
                            className='form-control' 
                            onChange={handleChange} 
                        />
                    </div>

                    <div className='col-sm-12 mt-2'>
                        <label htmlFor='image'>Image</label>
                        <input 
                            type='file' 
                            id='image' 
                            name='imageUpdate' 
                            className='form-control' 
                            onChange={handleChange} 
                        />
                    </div>

                    <div className='col-sm-4 mt-3'>
                        {formData.image && (
                            <img 
                                src={`${process.env.REACT_APP_BACKEND}awards/${formData.image}`} 
                                alt='Award' 
                                width={120}
                            />
                        )}
                    </div>
                </div>

                <div className='mt-3 text-right'>
                    <button className='btn btn-success' disabled={loading}>
                        Update Award
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UpdateAward;
