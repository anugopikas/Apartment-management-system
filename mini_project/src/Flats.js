import React, { useState, useEffect } from "react";
import axios from "axios";

function Flats() {

  const API_URL = "http://localhost:4000";

  const [flats, setFlats] = useState([]);

  const [flatNo, setFlatNo] = useState("");
  const [flatType, setFlatType] = useState("");
  const [floor, setFloor] = useState("");
  const [status, setStatus] = useState("Vacant");

  const [editId, setEditId] = useState(null);


  // GET ALL FLATS

  useEffect(() => {
    getFlats();
  }, []);

  async function getFlats() {
    try {
      const response = await axios.get(`${API_URL}/flats`);

      setFlats(response.data);
    }
    catch (error) {
      console.log(error);
      alert("Unable to fetch flats");
    }
  }


  // ADD AND UPDATE FLAT

  async function addFlat(e) {
    e.preventDefault();

    if (
      floor === "" ||
      Number(floor) < 0 ||
      Number(floor) > 20
    ) {
      alert("Floor number must be between 0 and 20!");
      return;
    }

    const newFlat = {
      flatNo: flatNo,
      flatType: flatType,
      floor: Number(floor),
      status: status
    };

    try {

      if (editId) {

        const response = await axios.put(
          `${API_URL}/upflat/${editId}`,
          newFlat
        );

        alert(response.data.message || "Flat updated successfully");

      }
      else {

        const response = await axios.post(
          `${API_URL}/newflat`,
          newFlat
        );

        alert(response.data.message || "Flat added successfully");

      }

      getFlats();
      clearForm();

    }
    catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message || "Operation failed"
      );
    }
  }


  // EDIT FLAT

  function editFlat(item) {

    setFlatNo(item.flatNo || "");
    setFlatType(item.flatType || "");
    setFloor(String(item.floor ?? ""));
    setStatus(item.status || "Vacant");

    setEditId(item._id);
  }


  // DELETE FLAT

  async function deleteFlat(id) {

    if (window.confirm("Are you sure you want to delete?")) {

      try {

        const response = await axios.delete(
          `${API_URL}/delflat/${id}`
        );

        alert(response.data.message || "Flat deleted successfully");

        getFlats();

      }
      catch (error) {
        console.log(error);

        alert(
          error.response?.data?.message || "Delete failed"
        );
      }
    }
  }


  // CLEAR FORM

  function clearForm() {

    setFlatNo("");
    setFlatType("");
    setFloor("");
    setStatus("Vacant");

    setEditId(null);
  }


  // FLOOR VALIDATION

  function handleFloorChange(e) {

    const value = e.target.value;

    if (value === "") {
      setFloor("");
    }
    else if (
      /^\d+$/.test(value) &&
      Number(value) >= 0 &&
      Number(value) <= 20
    ) {
      setFloor(value);
    }
  }


  return (
    <div>

      <h2>Flats Management</h2>

      <h3>Flat Details</h3>

      <form onSubmit={addFlat}>

        <input
          type="text"
          placeholder="Enter Flat Number"
          value={flatNo}
          onChange={(e) => setFlatNo(e.target.value)}
          required
        />


        <select
          value={flatType}
          onChange={(e) => setFlatType(e.target.value)}
          required
        >
          <option value="">Select Flat Type</option>
          <option value="1BHK">1BHK</option>
          <option value="2BHK">2BHK</option>
          <option value="3BHK">3BHK</option>
        </select>


        <input
          type="number"
          placeholder="Enter Floor Number"
          value={floor}
          onChange={handleFloorChange}
          min="0"
          max="20"
          step="1"
          required
        />


        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Vacant">Vacant</option>
          <option value="Occupied">Occupied</option>
        </select>


        <button type="submit">
          {editId ? "Update Flat" : "Add Flat"}
        </button>

        <button type="button" onClick={clearForm}>
          Clear
        </button>

      </form>


      <h3>Flat List</h3>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>ID</th>
            <th>Flat Number</th>
            <th>Flat Type</th>
            <th>Floor</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {flats.map((item) => (

            <tr key={item._id}>

              <td>{item._id}</td>
              <td>{item.flatNo}</td>
              <td>{item.flatType}</td>
              <td>{item.floor}</td>
              <td>{item.status}</td>

              <td>

                <button
                  type="button"
                  onClick={() => editFlat(item)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => deleteFlat(item._id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

          {flats.length === 0 && (
            <tr>
              <td colSpan="6">No Flats Found</td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}

export default Flats;