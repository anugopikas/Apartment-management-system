import React, { useState, useEffect } from "react";
import axios from "axios";

function Complaints() {

  const [complaints, setComplaints] = useState([]);

  const [cname, setCname] = useState("");
  const [flatno, setFlatno] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");

  const [editId, setEditId] = useState(null);

  const API = "http://localhost:4000";

  // GET - Display Complaints
  const getComplaints = async () => {
    try {
      const response = await axios.get(API + "/complaints");

      console.log("Complaints:", response.data);
      setComplaints(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getComplaints();
  }, []);

  // ADD / UPDATE Complaint
  async function addComplaint() {

    if (
      cname === "" ||
      flatno === "" ||
      description === ""
    ) {
      alert("Please fill all details");
      return;
    }

    const newComplaint = {
      complaintName: cname,
      flatNo: flatno,
      complaintDescription: description,
      status: status
    };

    try {

      if (editId === null) {

        await axios.post(API + "/newcomplaint", newComplaint);

        alert("Complaint Added Successfully");

      } else {

        await axios.put(API + "/upcomplaint/" + editId, newComplaint);

        alert("Complaint Updated Successfully");
      }

      clearForm();
      getComplaints();

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message || "Operation failed"
      );
    }
  }

  // EDIT Complaint
  function editComplaint(item) {
    setCname(item.complaintName);
    setFlatno(item.flatNo);
    setDescription(item.complaintDescription);
    setStatus(item.status);
    setEditId(item._id);
  }

  // DELETE Complaint
  async function deleteComplaint(id) {

    if (!window.confirm("Are you sure you want to delete?")) {
      return;
    }

    try {

      await axios.delete(API + "/delcomplaint/" + id);

      alert("Complaint Deleted Successfully");

      getComplaints();

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message || "Delete failed"
      );
    }
  }

  // CLEAR Form
  function clearForm() {
    setCname("");
    setFlatno("");
    setDescription("");
    setStatus("Pending");
    setEditId(null);
  }

  return (
    <div>
      <h2>Complaints Management</h2>

      <h3>Complaint Details</h3>

      <input
        type="text"
        placeholder="Complaint Name"
        value={cname}
        onChange={(e) => setCname(e.target.value)}
      />

      <input
        type="text"
        placeholder="Flat Number"
        value={flatno}
        onChange={(e) => setFlatno(e.target.value)}
      />

      <input
        type="text"
        placeholder="Complaint Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
      </select>

      <button onClick={addComplaint}>
        {editId === null ? "Add Complaint" : "Update Complaint"}
      </button>

      <button onClick={clearForm}>Clear</button>

      <h3>Complaint List</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Complaint Name</th>
            <th>Flat Number</th>
            <th>Description</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {complaints.map((item, index) => (
            <tr key={item._id}>
              <td>{index + 1}</td>
              <td>{item.complaintName}</td>
              <td>{item.flatNo}</td>
              <td>{item.complaintDescription}</td>
              <td>{item.status}</td>

              <td>
                <button onClick={() => editComplaint(item)}>
                  Edit
                </button>

                <button onClick={() => deleteComplaint(item._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {complaints.length === 0 && (
            <tr>
              <td colSpan="6">No Complaints Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Complaints;