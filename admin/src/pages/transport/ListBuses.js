import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getBuses, removeBus, updateBus } from 'slice/busSlice';
import AdminTable from 'common/AdminTable';
import { toast } from 'react-toastify';

const ListBuses = () => {
  const dispatch = useDispatch();
  const busData = useSelector((state) => state.bus);

  const [selectedBus, setSelectedBus] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    bus_number: '',
    driver_name: '',
    driver_mobile: '',
    route: '',
    emergency_number: ''
  });

  useEffect(() => {
    dispatch(getBuses());
  }, [dispatch]);

  const handleEditClick = (bus) => {
    setSelectedBus(bus);
    setFormData({
      bus_number: bus.bus_number,
      driver_name: bus.driver_name,
      driver_mobile: bus.driver_mobile,
      route: bus.route,
      emergency_number: bus.emergency_number || ''
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedBus(null);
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
      await dispatch(updateBus({ id: selectedBus.id, data: formData }));
      toast.success('Bus updated successfully!');
      dispatch(getBuses());  // Refresh after update
    } catch (error) {
      console.error('Error updating bus:', error);
      toast.error('Failed to update bus');
    }
    closeModal();
  };

  const tableHeaders = [
    { Header: 'ID', accessor: 'id' },
    { Header: 'Bus Number', accessor: 'bus_number' },
    { Header: 'Driver Name', accessor: 'driver_name' },
    { Header: 'Driver Mobile', accessor: 'driver_mobile' },
    { Header: 'Route', accessor: 'route' },
    { Header: 'Emergency Number', accessor: 'emergency_number' },
    {
      Header: 'Actions',
      accessor: 'actions',
      Cell: ({ row }) => (
        <>
          <button
            className="btn removebtn mx-1"
            onClick={() => dispatch(removeBus(row.original.id))}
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
          <h4 className="text-white font-weight-bold">Buses List</h4>
        </div>

        {busData?.data?.length > 0 && (
          <AdminTable tableHeaders={tableHeaders} tableData={busData.data} />
        )}
      </div>

      {showModal && selectedBus && (
        <div className="modal fade show d-block" tabIndex="-1" role="dialog">
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Bus</h5>
                <button type="button" className="close" onClick={closeModal} aria-label="Close">
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>
              <div className="modal-body">
                <input
                  type="text"
                  name="bus_number"
                  value={formData.bus_number}
                  onChange={handleFormChange}
                  className="form-control mb-2"
                  placeholder="Bus Number"
                />
                <input
                  type="text"
                  name="driver_name"
                  value={formData.driver_name}
                  onChange={handleFormChange}
                  className="form-control mb-2"
                  placeholder="Driver Name"
                />
                <input
                  type="text"
                  name="driver_mobile"
                  value={formData.driver_mobile}
                  onChange={handleFormChange}
                  className="form-control mb-2"
                  placeholder="Driver Mobile"
                />
                <input
                  type="text"
                  name="route"
                  value={formData.route}
                  onChange={handleFormChange}
                  className="form-control mb-2"
                  placeholder="Route"
                />
                <input
                  type="text"
                  name="emergency_number"
                  value={formData.emergency_number}
                  onChange={handleFormChange}
                  className="form-control mb-2"
                  placeholder="Emergency Number"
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

export default ListBuses;
