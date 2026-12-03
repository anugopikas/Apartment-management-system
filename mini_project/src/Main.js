import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./App.css";

import AdminDashboard from "./AdminDashboard";
import Residents from "./Residents";
import Flats from "./Flats";
import Visitors from "./Visitors";
import Complaints from "./Complaints";
import Maintenance from "./Maintenance";

function Main() {
  return (
    <div>
      <h1>Apartment Management System</h1>

      <nav>
        <Link to="/dashboard">Admin Dashboard</Link> {" | "}
        <Link to="/dashboard/residents">Residents</Link> {" | "}
        <Link to="/dashboard/flats">Flats</Link> {" | "}
        <Link to="/dashboard/visitors">Visitors</Link> {" | "}
        <Link to="/dashboard/complaints">Complaints</Link> {" | "}
        <Link to="/dashboard/maintenance">Maintenance</Link>
      </nav>

      <hr />

      <Routes>
        <Route index element={<AdminDashboard />} />
        <Route path="residents" element={<Residents />} />
        <Route path="flats" element={<Flats />} />
        <Route path="visitors" element={<Visitors />} />
        <Route path="complaints" element={<Complaints />} />
        <Route path="maintenance" element={<Maintenance />} />
      </Routes>
    </div>
  );
}

export default Main;