import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOneBus, updateBus } from 'slice/busSlice';
import { toast } from 'react-toastify';
import { useParams, useNavigate } from 'react-router-dom';

const UpdateBus = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, data } = useSelector((state) => state.bus);

    const [formData, setFormData] = useState({
        bus_number: '',
        driver_name: '',
        driver_mobile: '',
        route: '',
        emergency_number: ''
    });

    // ✅ Fetch bus by ID
    useEffect(() => {
        dispatch(getOneBus(id));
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
            await dispatch(updateBus({ id, data: formData }));
            toast.success('Bus updated successfully!');
            navigate('/buses/list');
        } catch (error) {
            console.error('Error updating bus:', error.message);
            toast.error('Failed to update bus');
        }
    };

    return (
        <div className='container card my-5'>
            <form onSubmit={handleSubmit}>
                <div className='row'>
                    <div className='col-sm-6 mt-2'>
                        <label htmlFor='bus_number'>Bus Number</label>
                        <input
                            type='text'
                            id='bus_number'
                            name='bus_number'
                            defaultValue={formData.bus_number}
                            className='form-control'
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className='col-sm-6 mt-2'>
                        <label htmlFor='driver_name'>Driver Name</label>
                        <input
                            type='text'
                            id='driver_name'
                            name='driver_name'
                            defaultValue={formData.driver_name}
                            className='form-control'
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className='col-sm-6 mt-2'>
                        <label htmlFor='driver_mobile'>Driver Mobile</label>
                        <input
                            type='text'
                            id='driver_mobile'
                            name='driver_mobile'
                            defaultValue={formData.driver_mobile}
                            className='form-control'
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className='col-sm-6 mt-2'>
                        <label htmlFor='route'>Route</label>
                        <input
                            type='text'
                            id='route'
                            name='route'
                            defaultValue={formData.route}
                            className='form-control'
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className='col-sm-6 mt-2'>
                        <label htmlFor='emergency_number'>Emergency Number</label>
                        <input
                            type='text'
                            id='emergency_number'
                            name='emergency_number'
                            defaultValue={formData.emergency_number}
                            className='form-control'
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className='mt-3 text-right'>
                    <button className='btn btn-success' disabled={loading}>
                        Update Bus
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UpdateBus;
