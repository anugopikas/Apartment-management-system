import React, { useEffect, useState } from "react";
import axios from "axios";

function Maintenance() {
  const [maintenance, setMaintenance] = useState([]);

  const [flatno, setFlatno] = useState("");
  const [rname, setRname] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Pending");

  const [editId, setEditId] = useState(null);

  const API = "http://localhost:4000";

  // GET - Display Maintenance
  const getMaintenance = async () => {
    try {
      const response = await axios.get(`${API}/maintenances`);
      setMaintenance(response.data);
    } catch (error) {
      console.log("Axios Error:", error);
    }
  };

  useEffect(() => {
    getMaintenance();
  }, []);

  // CLEAR FORM
  const clearForm = () => {
    setFlatno("");
    setRname("");
    setAmount("");
    setDate("");
    setStatus("Pending");
    setEditId(null);
  };

  // ADD / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!flatno || !rname || amount === "" || !date) {
      alert("Please fill all fields");
      return;
    }

    const amountNumber = Number(amount);

    if (
      !Number.isSafeInteger(amountNumber) ||
      amountNumber < 0
    ) {
      alert("Enter a valid positive whole number amount");
      return;
    }

    const maintenanceData = {
      flatNumber: flatno,
      residentName: rname,
      amount: amountNumber,
      date: date,
      status: status,
    };

    try {
      if (editId) {
        // PUT - UPDATE
        await axios.put(
          `${API}/upmaintenance/${editId}`,
          maintenanceData
        );

        alert("Updated Successfully");

      } else {
        // POST - ADD
        await axios.post(
          `${API}/newmaintenance`,
          maintenanceData
        );

        alert("Added Successfully");
      }

      clearForm();
      getMaintenance();

    } catch (error) {
      console.log("Submit Error:", error);

      alert(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  // EDIT
  const editMaintenance = (item) => {
    setFlatno(item.flatNumber);
    setRname(item.residentName);
    setAmount(String(item.amount));
    setDate(item.date ? item.date.substring(0, 10) : "");
    setStatus(item.status);
    setEditId(item._id);
  };

  // DELETE
  const deleteMaintenance = async (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      try {
        await axios.delete(`${API}/delmaintenance/${id}`);

        alert("Deleted Successfully");
        getMaintenance();

      } catch (error) {
        console.log("Delete Error:", error);

        alert(
          error.response?.data?.message || "Delete failed"
        );
      }
    }
  };

  return (
    <div>
      <h2>Maintenance Management</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Flat Number"
          value={flatno}
          onChange={(e) => setFlatno(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Resident Name"
          value={rname}
          onChange={(e) => setRname(e.target.value)}
          required
        />

        {/* AMOUNT INPUT */}
        <input
          type="text"
          placeholder="Enter Amount"
          value={amount}
          inputMode="numeric"
          onChange={(e) => {
            const value = e.target.value;

            // Only integer digits allowed
            if (/^\d*$/.test(value)) {
              setAmount(value);
            }
          }}
          required
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Pending">Pending</option>
          <option value="Paid">Paid</option>
        </select>

        <button type="submit">
          {editId ? "Update" : "Add Maintenance"}
        </button>

        <button type="button" onClick={clearForm}>
          Clear
        </button>

      </form>

      <h3>Maintenance Details</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Flat Number</th>
            <th>Resident Name</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {maintenance.map((item) => (
            <tr key={item._id}>
              <td>{item.flatNumber}</td>
              <td>{item.residentName}</td>
              <td>₹{item.amount}</td>
              <td>{item.date?.substring(0, 10)}</td>
              <td>{item.status}</td>

              <td>
                <button
                  type="button"
                  onClick={() => editMaintenance(item)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => deleteMaintenance(item._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Maintenance;