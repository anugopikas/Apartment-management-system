
const mongoose = require("mongoose");

const flatSchema = new mongoose.Schema({

    flatNo: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    floor: {
        type: Number,
        required: true,
        min: [0, "Floor number cannot be less than 0"],
        max: [20, "Floor number cannot be greater than 20"],
        validate: {
            validator: Number.isInteger,
            message: "Floor number must be a whole number"
        }
    },

    flatType: {
        type: String,
        required: true,
        enum: ["1BHK", "2BHK", "3BHK"]
    },

    status: {
        type: String,
        enum: ["Occupied", "Vacant"],
        default: "Vacant"
    }

}, {
    timestamps: true
});

const Flat = mongoose.model("Flat", flatSchema);

module.exports = Flat;
