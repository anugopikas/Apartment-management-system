import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

import AdminDashboard from "./AdminDashboard";
import Residents from "./Residents";
import Flats from "./Flats";
import Visitors from "./Visitors";
import Complaints from "./Complaints";
import Maintenance from "./Maintenance";

function App() {
  return (
    <BrowserRouter>
      <div>
        <h1>Apartment Management System</h1>

        <nav>
          <Link to="/">Admin Dashboard</Link> {" | "}
          <Link to="/residents">Residents</Link> {" | "}
          <Link to="/flats">Flats</Link> {" | "}
          <Link to="/visitors">Visitors</Link> {" | "}
          <Link to="/complaints">Complaints</Link> {" | "}
          <Link to="/maintenance">Maintenance</Link> {" | "}

        </nav>

        <hr />

        <Routes>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/residents" element={<Residents />} />
          <Route path="/flats" element={<Flats />} />
          <Route path="/visitors" element={<Visitors />} />
          <Route path="/complaints" element={<Complaints />} />
          <Route path="/maintenance" element={<Maintenance />} />
  
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;