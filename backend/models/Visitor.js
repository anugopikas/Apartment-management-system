const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    contact: {
        type: String,
        required: true,
        trim: true
    },

    flatNo: {
        type: String,
        required: true
    },

    purpose: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        default: Date.now
    }

}, {
    timestamps: true
});

const Visitor = mongoose.model("Visitor", visitorSchema);

module.exports = Visitor;