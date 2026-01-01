import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addBus } from "slice/busSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddBus = () => {
  const [formData, setFormData] = useState({
    bus_number: "",
    driver_name: "",
    driver_mobile: "",
    route: "",
    emergency_number: ""
  });

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.bus);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addBus(formData));
    toast.success("Bus added successfully!");
    navigate("/buses/list");
  };

  return (
    <div className="container-fluid mt-5">
         <div className='mainheadig mx-4'>
                <h4 className='text-white font-weight-bold'>Add Transport</h4>
            </div>
      <form onSubmit={handleSubmit}>
        <div className="row mx-4">
          <div className="col-sm-12 mt-3">
            <label htmlFor="bus_number">Bus Number</label>
            <input
              type="text"
              id="bus_number"
              name="bus_number"
              value={formData.bus_number}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-sm-12 mt-3">
            <label htmlFor="driver_name">Driver Name</label>
            <input
              type="text"
              id="driver_name"
              name="driver_name"
              value={formData.driver_name}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-sm-12 mt-3">
            <label htmlFor="driver_mobile">Driver Mobile</label>
            <input
              type="text"
              id="driver_mobile"
              name="driver_mobile"
              value={formData.driver_mobile}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-sm-12 mt-3">
            <label htmlFor="route">Route</label>
            <input
              type="text"
              id="route"
              name="route"
              value={formData.route}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-sm-12 mt-3">
            <label htmlFor="emergency_number">Emergency Number</label>
            <input
              type="text"
              id="emergency_number"
              name="emergency_number"
              value={formData.emergency_number}
              className="form-control"
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="mt-4 text-right mx-4">
          <button className="btn btn-lg addbtn" disabled={loading}>Add Bus</button>
        </div>
      </form>
    </div>
  );
};

export default AddBus;
