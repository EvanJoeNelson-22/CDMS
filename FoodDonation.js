const mongoose = require("mongoose");

const foodDonationSchema = new mongoose.Schema({
    restaurant_id: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true },
    food_type: { type: String, required: true },
    quantity: { type: Number, required: true },
    expiry_time: { type: Date, required: true },
    pickup_location: { type: String, required: true },
    organization_id: { type: String, required: true },
    status: { 
        type: String, 
        enum: ["offered", "accepted", "picked-up", "declined"], 
        default: "offered" 
    },
    created_at: { type: Date, default: Date.now },
});

module.exports = mongoose.model("FoodDonation", foodDonationSchema);
