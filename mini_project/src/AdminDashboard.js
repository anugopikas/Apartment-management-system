import React, { useState, useEffect } from "react";

function AdminDashboard() {
  const [residents, setResidents] = useState([]);
  const [flats, setFlats] = useState([]);
  const [visitors, setVisitors] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [maintenance, setMaintenance] = useState([]);

  const API = "http://localhost:4000";

  useEffect(() => {
    // Residents
    fetch(`${API}/residents`)
      .then((res) => res.json())
      .then((data) => setResidents(data))
      .catch((error) => console.log("Residents Error:", error));

    // Flats
    fetch(`${API}/flats`)
      .then((res) => res.json())
      .then((data) => setFlats(data))
      .catch((error) => console.log("Flats Error:", error));

    // Visitors
    fetch(`${API}/visitors`)
      .then((res) => res.json())
      .then((data) => setVisitors(data))
      .catch((error) => console.log("Visitors Error:", error));

    // Complaints
    fetch(`${API}/complaints`)
      .then((res) => res.json())
      .then((data) => setComplaints(data))
      .catch((error) => console.log("Complaints Error:", error));

    // Maintenance
    fetch(`${API}/maintenances`)
      .then((res) => res.json())
      .then((data) => setMaintenance(data))
      .catch((error) => console.log("Maintenance Error:", error));

  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <h3>Apartment Management Overview</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Module</th>
            <th>Total Records</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Residents</td>
            <td>{residents.length}</td>
          </tr>

          <tr>
            <td>Flats</td>
            <td>{flats.length}</td>
          </tr>

          <tr>
            <td>Visitors</td>
            <td>{visitors.length}</td>
          </tr>

          <tr>
            <td>Complaints</td>
            <td>{complaints.length}</td>
          </tr>

          <tr>
            <td>Maintenance</td>
            <td>{maintenance.length}</td>
          </tr>
        </tbody>
      </table>

      <h3>Complaint Status</h3>

      <p>
        Total Complaints: {complaints.length}
      </p>

      <p>
        Pending Complaints: {
          complaints.filter((c) => c.status === "Pending").length
        }
      </p>

      <p>
        In Progress Complaints: {
          complaints.filter((c) => c.status === "In Progress").length
        }
      </p>

      <p>
        Resolved Complaints: {
          complaints.filter((c) => c.status === "Resolved").length
        }
      </p>

      <h3>Maintenance Status</h3>

      <p>
        Total Maintenance Records: {maintenance.length}
      </p>

      <p>
        Paid Maintenance: {
          maintenance.filter((m) => m.status === "Paid").length
        }
      </p>

      <p>
        Unpaid Maintenance: {
          maintenance.filter((m) => m.status === "Pending").length
        }
      </p>

      <h3>Maintenance Amount Overview</h3>

      <p>
        Total Amount: ₹{
          maintenance.reduce((total, m) => total + Number(m.amount || 0), 0)
        }
      </p>

      <p>
        Paid Amount: ₹{
          maintenance
            .filter((m) => m.status === "Paid")
            .reduce((total, m) => total + Number(m.amount || 0), 0)
        }
      </p>

      <p>
        Pending Amount: ₹{
          maintenance
            .filter((m) => m.status === "Pending")
            .reduce((total, m) => total + Number(m.amount || 0), 0)
        }
      </p>

    </div>
  );
}

export default AdminDashboard;