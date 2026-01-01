import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getUniforms, removeUniform, updateUniform } from 'slice/uniformSlice'; 
import AdminTable from 'common/AdminTable';

import { toast } from 'react-toastify';

const ListUniforms = () => {
    const dispatch = useDispatch();
    const uniformData = useSelector((state) => state.uniform);

    const [selectedUniform, setSelectedUniform] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        class_name: '',
        days: '',
        person: 'boys',
        title: '',
        image: null,
        existingImage: '', 
    });

    useEffect(() => {
        dispatch(getUniforms());
    }, [dispatch]);

    const handleEditClick = (uniform) => {
        setSelectedUniform(uniform);
        setFormData({
            class_name: uniform.class_name,
            days: uniform.days,
            person: uniform.person,
            title: uniform.title,
            image: null,
            existingImage: `${process.env.REACT_APP_BACKEND}uploads/uniforms/${uniform.image}`, 
        });
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedUniform(null);
    };

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setFormData((prevData) => ({
            ...prevData,
            image: file,
        }));
    };

    const handleSaveChanges = async () => {
        const updatedData = new FormData();
        updatedData.append('class_name', formData.class_name);
        updatedData.append('days', formData.days);
        updatedData.append('person', formData.person);
        updatedData.append('title', formData.title);
        if (formData.image) {
            updatedData.append('image', formData.image);
        }

        try {
            await dispatch(updateUniform({ id: selectedUniform.id, data: updatedData }));
            toast.success('Uniform updated successfully!');
            dispatch(getUniforms());  // Refresh after update
        } catch (error) {
            console.error('Error updating uniform:', error);
            toast.error('Failed to update uniform');
        }

        closeModal();  // Close modal after save
    };

    const tableHeaders = [
        { Header: 'ID', accessor: 'id' },
        {
            Header: 'Image',
            accessor: 'image',
            Cell: ({ row }) => (
                <img
                    src={`${process.env.REACT_APP_BACKEND}uploads/uniforms/${row.original.image}`}
                    alt={row.original.title}
                    width={50}
                />
            ),
        },
        { Header: 'Class', accessor: 'class_name' },
        { Header: 'Days', accessor: 'days' },
        { Header: 'Person', accessor: 'person' },
        { Header: 'Title', accessor: 'title' },
        {
            Header: 'Actions',
            accessor: 'actions',
            Cell: ({ row }) => (
                <>
                    <button
                        className="btn removebtn mx-1"
                        onClick={() => dispatch(removeUniform(row.original.id))}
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
                    <h4 className="text-white font-weight-bold">Uniforms List</h4>
                </div>

                {uniformData?.data?.length > 0 && (
                    <AdminTable tableHeaders={tableHeaders} tableData={uniformData.data} />
                )}
            </div>

            {showModal && selectedUniform && (
                <div className="modal fade show d-block" tabIndex="-1" role="dialog" aria-labelledby="editUniformModal" aria-hidden="true">
                    <div className="modal-dialog modal-dialog-centered" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title" id="editUniformModal">Edit Uniform</h5>
                                <button type="button" className="close" onClick={closeModal} aria-label="Close">
                                    <span aria-hidden="true">&times;</span>
                                </button>
                            </div>
                            <div className="modal-body">
                                <p>Edit details for: <strong>{selectedUniform.title}</strong></p>
                                <input
                                    type="text"
                                    name="class_name"
                                    value={formData.class_name}
                                    onChange={handleFormChange}
                                    className="form-control mb-2"
                                    placeholder="Class Name"
                                />
                                <input
                                    type="text"
                                    name="days"
                                    value={formData.days}
                                    onChange={handleFormChange}
                                    className="form-control mb-2"
                                    placeholder="Days"
                                />
                                <select
                                    name="person"
                                    value={formData.person}
                                    onChange={handleFormChange}
                                    className="form-control mb-2"
                                >
                                    <option value="boys">Boys</option>
                                    <option value="girls">Girls</option>
                                </select>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleFormChange}
                                    className="form-control mb-2"
                                    placeholder="Title"
                                />
                                <input
                                    type="file"
                                    name="image"
                                    onChange={handleImageChange}
                                    className="form-control mb-2"
                                    accept="image/*"
                                />

                                {formData.image ? (
                                    <img
                                        src={URL.createObjectURL(formData.image)}
                                        alt="Preview"
                                        width={100}
                                        className="mt-2"
                                    />
                                ) : (
                                    <img
                                        src={formData.existingImage}
                                        alt="Existing"
                                        width={100}
                                        className="mt-2"
                                    />
                                )}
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

export default ListUniforms;
