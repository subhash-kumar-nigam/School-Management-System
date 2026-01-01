import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getHolidays, removeHoliday, updateHoliday } from 'slice/holidaySlice';
import AdminTable from 'common/AdminTable';

import { toast } from 'react-toastify';

const ListHolidays = () => {
    const dispatch = useDispatch();
    const holidayData = useSelector((state) => state.holiday);

    const [selectedHoliday, setSelectedHoliday] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        duration: '',
        teacher: '',
        student: ''
    });

    useEffect(() => {
        dispatch(getHolidays());
    }, [dispatch]);

    const handleEditClick = (holiday) => {
        setSelectedHoliday(holiday);
        setFormData({
            title: holiday.title,
            duration: holiday.duration,
            teacher: holiday.teacher,
            student: holiday.student,
        });
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedHoliday(null);
    };

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSaveChanges = async () => {
        try {
            await dispatch(updateHoliday({ id: selectedHoliday.id, data: formData }));
            toast.success('Holiday updated successfully!');
            dispatch(getHolidays());  // Refresh after update
        } catch (error) {
            console.error('Error updating holiday:', error);
            toast.error('Failed to update holiday');
        }
        closeModal();
    };

    const tableHeaders = [
        { Header: 'ID', accessor: 'id' },
        { Header: 'Title', accessor: 'title' },
        { Header: 'Duration', accessor: 'duration' },
        { Header: 'Teacher', accessor: 'teacher' },
        { Header: 'Student', accessor: 'student' },
        {
            Header: 'Actions',
            accessor: 'actions',
            Cell: ({ row }) => (
                <>
                    <button
                        className="btn removebtn mx-1"
                        onClick={() => dispatch(removeHoliday(row.original.id))}
                    >
                        Remove
                    </button>
                    <button
                        className="btn editbtn mx-1"
                        onClick={() => handleEditClick(row.original)}
                    >
                        Edit
                    </button>
                </>
            ),
        },
    ];

    return (
        <>
            <div className="container-fluid mt-5">
                <div className="mainheadig mx-4">
                    <h4 className="text-white font-weight-bold">Holidays List</h4>
                </div>

                {holidayData?.data?.length > 0 && (
                    <AdminTable tableHeaders={tableHeaders} tableData={holidayData.data} />
                )}
            </div>

            {showModal && selectedHoliday && (
                <div className="modal fade show d-block" tabIndex="-1" role="dialog">
                    <div className="modal-dialog modal-dialog-centered" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Edit Holiday</h5>
                                <button type="button" className="close" onClick={closeModal} aria-label="Close">
                                    <span aria-hidden="true">&times;</span>
                                </button>
                            </div>
                            <div className="modal-body">
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleFormChange}
                                    className="form-control mb-2"
                                    placeholder="Title"
                                />
                                <input
                                    type="text"
                                    name="duration"
                                    value={formData.duration}
                                    onChange={handleFormChange}
                                    className="form-control mb-2"
                                    placeholder="Duration"
                                />
                                <input
                                    type="text"
                                    name="teacher"
                                    value={formData.teacher}
                                    onChange={handleFormChange}
                                    className="form-control mb-2"
                                    placeholder="Teacher"
                                />
                                <input
                                    type="text"
                                    name="student"
                                    value={formData.student}
                                    onChange={handleFormChange}
                                    className="form-control mb-2"
                                    placeholder="Student"
                                />
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={closeModal}>Close</button>
                                <button type="button" className="btn btn-primary" onClick={handleSaveChanges}>Save Changes</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ListHolidays;
