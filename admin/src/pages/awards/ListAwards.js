import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getAwards, removeAward, updateAward } from 'slice/awardSlice'; 
import AdminTable from 'common/AdminTable';
import TruncatedMessage from 'common/TruncatedMessage';
import { toast } from 'react-toastify';

const ListAwards = () => {
    const dispatch = useDispatch();
    const awardData = useSelector((state) => state.award);

    const [selectedAward, setSelectedAward] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        year: '',
        image: null,
        existingImage: '', 
    });

    useEffect(() => {
        dispatch(getAwards());
    }, [dispatch]);

    const handleEditClick = (award) => {
        setSelectedAward(award);
        setFormData({
            title: award.title,
            description: award.description,
            year: award.year,
            image: null,
            existingImage: `${process.env.REACT_APP_BACKEND}uploads/awards/${award.image}`, 
        });
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedAward(null);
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
        updatedData.append('title', formData.title);
        updatedData.append('description', formData.description);
        updatedData.append('year', formData.year);
        if (formData.image) {
            updatedData.append('image', formData.image);
        }

        try {
            await dispatch(updateAward({ id: selectedAward.id, data: updatedData }));
            toast.success('Award updated successfully!');
            dispatch(getAwards());  // Refresh after update
        } catch (error) {
            console.error('Error updating award:', error);
            toast.error('Failed to update award');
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
                    src={`${process.env.REACT_APP_BACKEND}uploads/awards/${row.original.image}`}
                    alt={row.original.title}
                    width={50}
                />
            ),
        },
        { Header: 'Title', accessor: 'title' },
        { 
            Header: 'Description', 
            accessor: 'description',
            Cell: ({ row }) => <TruncatedMessage text={row.original.description} maxLength={30} />
        },
        { Header: 'Year', accessor: 'year' },
        {
            Header: 'Actions',
            accessor: 'actions',
            Cell: ({ row }) => (
                <>
                    <button
                        className="btn removebtn mx-1"
                        onClick={() => dispatch(removeAward(row.original.id))}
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
                    <h4 className="text-white font-weight-bold">Awards List</h4>
                </div>

                {awardData?.data?.length > 0 && (
                    <AdminTable tableHeaders={tableHeaders} tableData={awardData.data} />
                )}
            </div>

            {showModal && selectedAward && (
                <div className="modal fade show d-block" tabIndex="-1" role="dialog" aria-labelledby="editAwardModal" aria-hidden="true">
                    <div className="modal-dialog modal-dialog-centered" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title" id="editAwardModal">Edit Award</h5>
                                <button type="button" className="close" onClick={closeModal} aria-label="Close">
                                    <span aria-hidden="true">&times;</span>
                                </button>
                            </div>
                            <div className="modal-body">
                                <p>Edit details for: <strong>{selectedAward.title}</strong></p>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleFormChange}
                                    className="form-control mb-2"
                                    placeholder="Title"
                                />
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleFormChange}
                                    className="form-control mb-2"
                                    placeholder="Description"
                                />
                                <input
                                    type="number"
                                    name="year"
                                    value={formData.year}
                                    onChange={handleFormChange}
                                    className="form-control mb-2"
                                    placeholder="Year"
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

export default ListAwards;
