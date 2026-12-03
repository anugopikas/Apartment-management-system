const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({

    complaintName: {
        type: String,
        required: true,
        trim: true
    },

    flatNo: {
        type: String,
        required: true,
        trim: true
    },

    complaintDescription: {
        type: String,
        required: true,
        trim: true
    },

    status: {
        type: String,
        enum: ["Pending", "In Progress", "Resolved"],
        default: "Pending"
    }

}, {
    timestamps: true
});

const Complaint = mongoose.model("Complaint", complaintSchema);

module.exports = Complaint;