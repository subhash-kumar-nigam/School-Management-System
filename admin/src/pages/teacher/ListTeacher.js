import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getTeacher, removeTeacher, updateTeacher } from 'slice/teacherSlice';
import AdminTable from 'common/AdminTable';
import { toast } from 'react-toastify';

const ListTeacher = () => {
  const dispatch = useDispatch();
  const { data: teacherList } = useSelector((state) => state.teacher);

  const [showModal, setShowModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    subject: '',
    classTeacher: '',
    classesTaught: '',
    totalPeriod: '',
    is_active: 1,
    photo: null,
    existingphoto: ''
  });

  useEffect(() => {
    dispatch(getTeacher());
  }, [dispatch]);

  const handleEditClick = (teacher) => {
    setSelectedTeacher(teacher);
    setFormData({
      name: teacher.name,
      mobile: teacher.mobile,
      subject: teacher.subject,
      classTeacher: teacher.classTeacher,
      classesTaught: teacher.classesTaught,
      totalPeriod: teacher.totalPeriod,
      is_active: teacher.is_active,
      photo: null,
      existingphoto: teacher.photo
        ? `${process.env.REACT_APP_BACKEND}uploads/teachers/${teacher.photo}`
        : ''
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedTeacher(null);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData((prev) => ({ ...prev, [name]: files[0] }));
  };

  const handleSaveChanges = async () => {
    const updatedData = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (key === 'photo') {
        if (value) updatedData.append(key, value);
      } else if (!key.startsWith('existing')) {
        updatedData.append(key, value);
      }
    });

    try {
      await dispatch(updateTeacher({ id: selectedTeacher.id, data: updatedData }));
      toast.success('Teacher updated successfully');
      dispatch(getTeacher());
      closeModal();
    } catch {
      toast.error('Failed to update teacher');
    }
  };

  const tableHeaders = [
    { Header: 'ID', accessor: 'id' },
    {
      Header: 'Photo',
      accessor: 'photo',
      Cell: ({ row }) =>
        row.original.photo ? (
          <img
            src={`${process.env.REACT_APP_BACKEND}uploads/teachers/${row.original.photo}`}
            width={50}
            alt="teacher-pic"
          />
        ) : (
          'No Image'
        ),
    },
    { Header: 'Name', accessor: 'name' },
    { Header: 'Mobile', accessor: 'mobile' },
    { Header: 'Subject', accessor: 'subject' },
    { Header: 'Class Teacher', accessor: 'classTeacher' },
    { Header: 'Classes Taught', accessor: 'classesTaught' },
    { Header: 'Total Period', accessor: 'totalPeriod' },
    {
      Header: 'Status',
      accessor: 'is_active',
      Cell: ({ value }) => (value === 1 ? 'Active' : 'Inactive'),
    },
    {
      Header: 'Actions',
      accessor: 'actions',
      Cell: ({ row }) => (
        <>
          <button className="btn btn-danger mx-1" onClick={() => dispatch(removeTeacher(row.original.id))}>
            Remove
          </button>
          <button className="btn btn-primary mx-1" onClick={() => handleEditClick(row.original)}>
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
          <h4 className="text-white font-weight-bold">Teacher List</h4>
        </div>
        {teacherList?.length > 0 && (
          <AdminTable tableHeaders={tableHeaders} tableData={teacherList} />
        )}
      </div>

      {showModal && selectedTeacher && (
        <div className="modal fade show d-block" tabIndex="-1" role="dialog">
          <div className="modal-dialog modal-dialog-centered modal-lg" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Edit Teacher</h5>
                <button type="button" className="close" onClick={closeModal}>
                  <span>&times;</span>
                </button>
              </div>
              <div className="modal-body">
                {['name','mobile','subject','classTeacher','classesTaught','totalPeriod'].map((field) => (
                  <div key={field} className="mb-2">
                    <label htmlFor={field} className="form-label">{field}</label>
                    <input
                      id={field}
                      type={field === 'totalPeriod' ? 'number' : 'text'}
                      name={field}
                      value={formData[field]}
                      onChange={handleFormChange}
                      className="form-control"
                    />
                  </div>
                ))}

                <div className="mb-2">
                  <label htmlFor="is_active" className="form-label">Status</label>
                  <select
                    id="is_active"
                    name="is_active"
                    value={formData.is_active}
                    onChange={handleFormChange}
                    className="form-control"
                  >
                    <option value={1}>Active</option>
                    <option value={0}>Inactive</option>
                  </select>
                </div>

                <div className="mb-2">
                  <label htmlFor="photo" className="form-label">Photo</label>
                  <input
                    id="photo"
                    type="file"
                    name="photo"
                    onChange={handleFileChange}
                    className="form-control"
                  />
                  {formData.photo ? (
                    <img src={URL.createObjectURL(formData.photo)} width={100} alt="preview" className="mt-2" />
                  ) : (
                    formData.existingphoto && <img src={formData.existingphoto} width={100} alt="existing" className="mt-2" />
                  )}
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={closeModal}>Close</button>
                <button className="btn btn-primary" onClick={handleSaveChanges}>Save</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ListTeacher;
