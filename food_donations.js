const express = require("express");
const router = express.Router();
const FoodDonation = require("../models/FoodDonation");
const authMiddleware = require("../middleware/auth");

// Create new food donation offer - protected route
router.post("/create", authMiddleware, async (req, res) => {
    try {
        const { food_type, quantity, expiry_time, pickup_location, organization_id } = req.body;
        
        // Validation
        if (!food_type || !quantity || !expiry_time || !pickup_location || !organization_id) {
            return res.status(400).send("All fields are required");
        }

        // Create donation
        const newDonation = new FoodDonation({
            restaurant_id: req.user._id,
            food_type,
            quantity,
            expiry_time,
            pickup_location,
            organization_id,
            status: "offered",
        });

        await newDonation.save();
        console.log('✅ Food donation created by restaurant:', req.user.email);
        
        res.status(201).json(newDonation);
    } catch (error) {
        console.error('Donation creation error:', error);
        res.status(500).send("Server error");
    }
});

// Get donation history for logged-in restaurant - protected route
router.get("/history", authMiddleware, async (req, res) => {
    try {
        const donations = await FoodDonation.find({ restaurant_id: req.user._id })
            .sort({ created_at: -1 });
        
        // Format donations with organization name (mock for now)
        const formattedDonations = donations.map(donation => ({
            ...donation.toObject(),
            organization_name: "Partner Organization", // Replace with actual lookup
        }));
        
        res.json(formattedDonations);
    } catch (error) {
        console.error('History retrieval error:', error);
        res.status(500).send("Server error");
    }
});

module.exports = router;
