import React, { useEffect, useState } from "react";
import axios from "axios";

function Residents() {

  const API_URL = "http://localhost:4000";

  const [residents, setResidents] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    flatNo: "",
    address: ""
  });

  const [editId, setEditId] = useState(null);

  // GET ALL RESIDENTS
  const getResidents = async () => {
    try {
      const response = await axios.get(API_URL + "/residents");
      setResidents(response.data);
    }
    catch (err) {
      console.log(err);
      alert("Unable to fetch residents");
    }
  };

  useEffect(() => {
    getResidents();
  }, []);

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // INSERT AND UPDATE RESIDENT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      if (editId === null) {

        await axios.post(
          API_URL + "/newres",
          formData
        );

        alert("Resident added successfully");

      }
      else {

        await axios.put(
          API_URL + "/upres/" + editId,
          formData
        );

        alert("Resident updated successfully");

      }

      handleClear();
      getResidents();

    }
    catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Error saving resident");
    }
  };

  // EDIT RESIDENT
  const handleEdit = (resident) => {

    setFormData({
      name: resident.name || "",
      contact: resident.contact || "",
      flatNo: resident.flatNo || "",
      address: resident.address || ""
    });

    setEditId(resident._id);
  };

  // DELETE RESIDENT
  const handleDelete = async (id) => {

    if (window.confirm("Are you sure you want to delete?")) {

      try {

        await axios.delete(
          API_URL + "/delres/" + id
        );

        alert("Resident deleted successfully");

        getResidents();

      }
      catch (err) {
        console.log(err);
        alert(err.response?.data?.message || "Error deleting resident");
      }

    }
  };

  // CLEAR FORM
  const handleClear = () => {

    setFormData({
      name: "",
      contact: "",
      flatNo: "",
      address: ""
    });

    setEditId(null);
  };

  return (

    <div className="container">

      <h2>Resident Management</h2>

      {/* RESIDENT FORM */}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="contact"
          placeholder="Enter Contact"
          value={formData.contact}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="flatNo"
          placeholder="Enter Flat Number"
          value={formData.flatNo}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="address"
          placeholder="Enter Address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editId === null ? "Add Resident" : "Update Resident"}
        </button>

        <button type="button" onClick={handleClear}>
          Clear
        </button>

      </form>

      {/* RESIDENT DETAILS TABLE */}

      <h3>Resident Details</h3>

      <table border="1" cellPadding="10">

        <thead>

          <tr>
            <th>Name</th>
            <th>Contact</th>
            <th>Flat Number</th>
            <th>Address</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {residents.map((resident) => (

            <tr key={resident._id}>

              <td>{resident.name}</td>
              <td>{resident.contact}</td>
              <td>{resident.flatNo}</td>
              <td>{resident.address}</td>

              <td>

                <button
                  type="button"
                  onClick={() => handleEdit(resident)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(resident._id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

          {residents.length === 0 && (

            <tr>
              <td colSpan="5">No residents found</td>
            </tr>

          )}

        </tbody>

      </table>

    </div>

  );

}

export default Residents;