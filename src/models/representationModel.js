const mongoose = require("mongoose");

const representationSchema = new mongoose.Schema({
    country: { type: String, required: true },
    coach: String,
    group: String,
    titles: Number,
    password: String
});

module.exports = mongoose.model("Representation", representationSchema);
