const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const Resident = require("./models/Resident");
const Flat = require("./models/Flat");
const Visitor = require("./models/Visitor");
const Complaint = require("./models/Complaints");
const Maintenance = require("./models/Maintenance");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const app = express();

app.use(cors());
app.use(express.json());


// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.log("DB Connection error:", err));

  // Register user - admin account create panna mattum use pannunga
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required"
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({ email: cleanEmail });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name: name,
      email: cleanEmail,
      password: hashedPassword
    });

    await user.save();

    res.status(201).json({
      message: "User registered successfully"
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Login user
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: cleanEmail });

    if (!user) {
      return res.status(401).json({
        message: "Email or password is incorrect"
      });
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Email or password is incorrect"
      });
    }

    res.status(200).json({
      message: "Login successful",
      user: {
        name: user.name,
        email: user.email
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ================= RESIDENT CRUD =================

// GET - View all residents
app.get("/residents", async (req, res) => {
  try {
    const residents = await Resident.find();
    res.status(200).json(residents);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST - Add resident
app.post("/newres", async (req, res) => {
  try {
    const resident = new Resident(req.body);
    const savedResident = await resident.save();
    res.status(201).json(savedResident);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT - Update resident
app.put("/upres/:id", async (req, res) => {
  try {
    const updatedResident = await Resident.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedResident) {
      return res.status(404).json({ message: "Resident not found" });
    }

    res.status(200).json(updatedResident);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE - Delete resident
app.delete("/delres/:id", async (req, res) => {
  try {
    const deletedResident = await Resident.findByIdAndDelete(req.params.id);

    if (!deletedResident) {
      return res.status(404).json({ message: "Resident not found" });
    }

    res.status(200).json({ message: "Resident deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


// ================= FLAT CRUD =================

app.get("/flats", async (req, res) => {
  try {
    const flats = await Flat.find();
    res.status(200).json(flats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post("/newflat", async (req, res) => {
  try {
    const flat = new Flat(req.body);
    const savedFlat = await flat.save();
    res.status(201).json(savedFlat);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.put("/upflat/:id", async (req, res) => {
  try {
    const updatedFlat = await Flat.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedFlat) {
      return res.status(404).json({ message: "Flat not found" });
    }

    res.status(200).json(updatedFlat);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete("/delflat/:id", async (req, res) => {
  try {
    const deletedFlat = await Flat.findByIdAndDelete(req.params.id);

    if (!deletedFlat) {
      return res.status(404).json({ message: "Flat not found" });
    }

    res.status(200).json({ message: "Flat deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


// ================= VISITOR CRUD =================

app.get("/visitors", async (req, res) => {
  try {
    const visitors = await Visitor.find();
    res.status(200).json(visitors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post("/newvisitor", async (req, res) => {
  try {
    const visitor = new Visitor(req.body);
    const savedVisitor = await visitor.save();
    res.status(201).json(savedVisitor);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.put("/upvisitor/:id", async (req, res) => {
  try {
    const updatedVisitor = await Visitor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedVisitor) {
      return res.status(404).json({ message: "Visitor not found" });
    }

    res.status(200).json(updatedVisitor);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete("/delvisitor/:id", async (req, res) => {
  try {
    const deletedVisitor = await Visitor.findByIdAndDelete(req.params.id);

    if (!deletedVisitor) {
      return res.status(404).json({ message: "Visitor not found" });
    }

    res.status(200).json({ message: "Visitor deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


// ================= COMPLAINT CRUD =================

app.get("/complaints", async (req, res) => {
  try {
    const complaints = await Complaint.find();
    res.status(200).json(complaints);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post("/newcomplaint", async (req, res) => {
  try {
    const complaint = new Complaint(req.body);
    const savedComplaint = await complaint.save();
    res.status(201).json(savedComplaint);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.put("/upcomplaint/:id", async (req, res) => {
  try {
    const updatedComplaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedComplaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.status(200).json(updatedComplaint);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete("/delcomplaint/:id", async (req, res) => {
  try {
    const deletedComplaint = await Complaint.findByIdAndDelete(req.params.id);

    if (!deletedComplaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.status(200).json({ message: "Complaint deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


// ================= MAINTENANCE CRUD =================

app.get("/maintenances", async (req, res) => {
  try {
    const maintenances = await Maintenance.find();
    res.status(200).json(maintenances);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post("/newmaintenance", async (req, res) => {
  try {
    const maintenance = new Maintenance(req.body);
    const savedMaintenance = await maintenance.save();
    res.status(201).json(savedMaintenance);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.put("/upmaintenance/:id", async (req, res) => {
  try {
    const updatedMaintenance = await Maintenance.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedMaintenance) {
      return res.status(404).json({ message: "Maintenance not found" });
    }

    res.status(200).json(updatedMaintenance);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete("/delmaintenance/:id", async (req, res) => {
  try {
    const deletedMaintenance = await Maintenance.findByIdAndDelete(req.params.id);

    if (!deletedMaintenance) {
      return res.status(404).json({ message: "Maintenance not found" });
    }

    res.status(200).json({ message: "Maintenance deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


// ================= SERVER =================

const PORT = 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});