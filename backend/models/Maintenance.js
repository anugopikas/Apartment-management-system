const mongoose = require("mongoose");

const maintenanceSchema = new mongoose.Schema({

    flatNumber: {
        type: String,
        required: true,
        trim: true
    },

    residentName: {
        type: String,
        required: true,
        trim: true
    },

    amount: {
        type: Number,
        required: true,
        min: 0
    },

    date: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        enum: ["Pending", "Paid"],
        default: "Pending"
    }

}, {
    timestamps: true
});

const Maintenance = mongoose.model("Maintenance", maintenanceSchema);

module.exports = Maintenance;