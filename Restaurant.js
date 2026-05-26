const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    address: { type: String, required: true },
    role: { type: String, default: 'restaurant' },
    created_at: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Restaurant", restaurantSchema);
