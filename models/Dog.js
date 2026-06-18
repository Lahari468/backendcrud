const mongoose = require("mongoose");

const dogSchema = new mongoose.Schema({
    breed: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    nickname: {
        type: String
    }
});

module.exports = mongoose.model("Dog", dogSchema);