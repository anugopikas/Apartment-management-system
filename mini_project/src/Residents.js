
import React, { useEffect, useState } from "react";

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

  // GET - Display residents
  const getResidents = async () => {
    try {
      const response = await fetch(`${API_URL}/residents`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch residents");
      }

      setResidents(data);
    } catch (err) {
      alert(err.message);
    }
  };

  useEffect(() => {
    getResidents();
  }, []);

  // Input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // POST and PUT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editId
        ? `${API_URL}/upres/${editId}`
        : `${API_URL}/newres`;

      const method = editId ? "PUT" : "POST";

      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Operation failed");
      }

      alert(editId
        ? "Resident updated successfully"
        : "Resident added successfully"
      );

      handleClear();
      getResidents();

    } catch (err) {
      alert(err.message);
    }
  };

  // Edit resident
  const handleEdit = (resident) => {
    setFormData({
      name: resident.name || "",
      contact: resident.contact || "",
      flatNo: resident.flatNo || "",
      address: resident.address || ""
    });

    setEditId(resident._id);
  };

  // DELETE resident
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this resident?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/delres/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      alert("Resident deleted successfully");
      getResidents();

    } catch (err) {
      alert(err.message);
    }
  };

  // Clear form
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

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Resident Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="contact"
          placeholder="Contact Number"
          value={formData.contact}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="flatNo"
          placeholder="Flat Number"
          value={formData.flatNo}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editId ? "Update Resident" : "Add Resident"}
        </button>

        <button type="button" onClick={handleClear}>
          Clear
        </button>

      </form>

      <h3>Resident List</h3>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Name</th>
            <th>Contact</th>
            <th>Flat Number</th>
            <th>Address</th>
            <th>Actions</th>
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
