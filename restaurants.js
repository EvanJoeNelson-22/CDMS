const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Restaurant = require("../models/Restaurant");

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key_change_this";

// Register new restaurant
router.post("/register", async (req, res) => {
    try {
        const { name, email, password, address } = req.body;
        
        // Validation
        if (!name || !email || !password || !address) {
            return res.status(400).send("All fields are required");
        }

        // Check if email already exists
        const existing = await Restaurant.findOne({ email });
        if (existing) {
            return res.status(400).send("Email already registered");
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new restaurant
        const newRestaurant = new Restaurant({ 
            name, 
            email, 
            password: hashedPassword, 
            address,
            role: 'restaurant'
        });
        
        await newRestaurant.save();
        console.log('✅ Restaurant registered:', email);

        res.status(201).send("Restaurant registered successfully");
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).send("Server error");
    }
});

// Login restaurant
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Find restaurant
        const restaurant = await Restaurant.findOne({ email });
        if (!restaurant) {
            return res.status(400).send("Invalid credentials");
        }

        // Verify password
        const match = await bcrypt.compare(password, restaurant.password);
        if (!match) {
            return res.status(400).send("Invalid credentials");
        }

        // Generate JWT token
        const token = jwt.sign(
            { 
                _id: restaurant._id, 
                role: 'restaurant', 
                email: restaurant.email 
            }, 
            JWT_SECRET, 
            { expiresIn: '7d' }
        );

        console.log('✅ Restaurant logged in:', email);

        res.status(200).json({ 
            token, 
            user: {
                id: restaurant._id,
                name: restaurant.name,
                email: restaurant.email
            },
            message: "Login successful" 
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).send("Server error");
    }
});

module.exports = router;
