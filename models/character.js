const mongoose = require("mongoose");

const characterSchema = new mongoose.Schema({
    image: {
        type: String,
        required: true
    },
    characterName: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    house: {
        type: String,
        required: true
    },
    wand: {
        type: String,
        required: true
    },
    patronus: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model("character", characterSchema);

