const mongoose = require("mongoose");

const donorSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    userType: { type: String, default: 'donor' },
    isVerified: { type: Boolean, default: true },
    isActive: { type: Boolean, default: true },
    created_at: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Donor", donorSchema);
