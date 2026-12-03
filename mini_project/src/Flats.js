
import React, { useState, useEffect } from "react";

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

  function getFlats() {
    fetch(`${API_URL}/flats`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to fetch flats");
        }
        return res.json();
      })
      .then((data) => setFlats(data))
      .catch((error) => console.log(error));
  }

  // ADD AND UPDATE FLAT
  function addFlat(e) {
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

    const url = editId
      ? `${API_URL}/upflat/${editId}`
      : `${API_URL}/newflat`;

    const method = editId ? "PUT" : "POST";

    fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newFlat)
    })
      .then(async (res) => {
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Operation failed");
        }

        return data;
      })
      .then((data) => {
        alert(data.message || "Success");
        getFlats();
        clearForm();
      })
      .catch((error) => alert(error.message));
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
  function deleteFlat(id) {

    if (window.confirm("Are you sure you want to delete?")) {

      fetch(`${API_URL}/delflat/${id}`, {
        method: "DELETE"
      })
        .then(async (res) => {
          const data = await res.json();

          if (!res.ok) {
            throw new Error(data.message || "Delete failed");
          }

          return data;
        })
        .then((data) => {
          alert(data.message || "Flat deleted");
          getFlats();
        })
        .catch((error) => alert(error.message));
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
                <button onClick={() => editFlat(item)}>
                  Edit
                </button>

                <button onClick={() => deleteFlat(item._id)}>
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
