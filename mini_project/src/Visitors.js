import React, { useState, useEffect } from "react";

function Visitors() {

  const [visitors, setVisitors] = useState([]);

  const [vname, setVname] = useState("");
  const [contact, setContact] = useState("");
  const [flatno, setFlatno] = useState("");
  const [purpose, setPurpose] = useState("");
  const [date, setDate] = useState("");

  const [editId, setEditId] = useState(null);

  const API = "http://localhost:4000";

  // GET - Display Visitors
  const getVisitors = () => {
    fetch(API + "/visitors")
      .then((res) => res.json())
      .then((data) => {
        console.log("Visitors:", data);
        setVisitors(data);
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    getVisitors();
  }, []);

  // ADD / UPDATE Visitor
  function addVisitor() {

    if (
      vname === "" ||
      contact === "" ||
      flatno === "" ||
      purpose === "" ||
      date === ""
    ) {
      alert("Please fill all details");
      return;
    }

    const newVisitor = {
      name: vname,
      contact: contact,
      flatNo: flatno,
      purpose: purpose,
      date: date
    };

    const url = editId === null
      ? API + "/newvisitor"
      : API + "/upvisitor/" + editId;

    const method = editId === null ? "POST" : "PUT";

    fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newVisitor)
    })
      .then(async (res) => {
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Operation failed");
        }

        return data;
      })
      .then(() => {
        alert(
          editId === null
            ? "Visitor Added Successfully"
            : "Visitor Updated Successfully"
        );

        clearForm();
        getVisitors();
      })
      .catch((error) => {
        console.log(error);
        alert(error.message);
      });
  }

  // EDIT Visitor
  function editVisitor(item) {
    setVname(item.name);
    setContact(item.contact);
    setFlatno(item.flatNo);
    setPurpose(item.purpose);
    setDate(item.date ? item.date.substring(0, 10) : "");
    setEditId(item._id);
  }

  // DELETE Visitor
  function deleteVisitor(id) {

    if (!window.confirm("Are you sure you want to delete?")) {
      return;
    }

    fetch(API + "/delvisitor/" + id, {
      method: "DELETE"
    })
      .then(async (res) => {
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Delete failed");
        }

        return data;
      })
      .then(() => {
        alert("Visitor Deleted Successfully");
        getVisitors();
      })
      .catch((error) => {
        console.log(error);
        alert(error.message);
      });
  }

  // CLEAR Form
  function clearForm() {
    setVname("");
    setContact("");
    setFlatno("");
    setPurpose("");
    setDate("");
    setEditId(null);
  }

  return (
    <div>
      <h2>Visitors Management</h2>

      <h3>Visitor Details</h3>

      <input
        type="text"
        placeholder="Visitor Name"
        value={vname}
        onChange={(e) => setVname(e.target.value)}
      />

      <input
        type="text"
        placeholder="Contact Number"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
      />
      

      <input
        type="text"
        placeholder="Flat Number"
        value={flatno}
        onChange={(e) => setFlatno(e.target.value)}
      />
      

      <input
        type="text"
        placeholder="Purpose of Visit"
        value={purpose}
        onChange={(e) => setPurpose(e.target.value)}
      />
     

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      

      <button onClick={addVisitor}>
        {editId === null ? "Add Visitor" : "Update Visitor"}
      </button>

      <button onClick={clearForm}>Clear</button>

      <h3>Visitor List</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Contact</th>
            <th>Flat Number</th>
            <th>Purpose</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {visitors.map((item, index) => (
            <tr key={item._id}>
              <td>{index + 1}</td>
              <td>{item.name}</td>
              <td>{item.contact}</td>
              <td>{item.flatNo}</td>
              <td>{item.purpose}</td>
              <td>{item.date ? item.date.substring(0, 10) : ""}</td>
              <td>
                <button onClick={() => editVisitor(item)}>
                  Edit
                </button>

                <button onClick={() => deleteVisitor(item._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {visitors.length === 0 && (
            <tr>
              <td colSpan="7">No Visitors Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Visitors;