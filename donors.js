const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Donor = require("../models/Donor");

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key_change_this";

// Register new donor
router.post("/register", async (req, res) => {
    try {
        const { firstName, lastName, email, password, userType } = req.body;
        
        // Validation
        if (!firstName || !lastName || !email || !password) {
            return res.status(400).send("All fields are required");
        }

        // Check if email already exists
        const existing = await Donor.findOne({ email });
        if (existing) {
            return res.status(400).send("Email already registered");
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new donor
        const newDonor = new Donor({ 
            firstName,
            lastName,
            email, 
            password: hashedPassword,
            userType: userType || 'donor',
            isVerified: true,
            isActive: true
        });
        
        await newDonor.save();
        console.log('✅ Donor registered:', email);

        res.status(201).send("Donor registered successfully");
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).send("Server error");
    }
});

// Login donor
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Find donor
        const donor = await Donor.findOne({ email });
        if (!donor) {
            return res.status(400).send("Invalid credentials");
        }

        // Check if account is active
        if (!donor.isActive) {
            return res.status(403).send("Account is inactive");
        }

        // Verify password
        const match = await bcrypt.compare(password, donor.password);
        if (!match) {
            return res.status(400).send("Invalid credentials");
        }

        // Generate JWT token
        const token = jwt.sign(
            { 
                _id: donor._id, 
                userType: donor.userType, 
                email: donor.email 
            }, 
            JWT_SECRET, 
            { expiresIn: '7d' }
        );

        console.log('✅ Donor logged in:', email);

        res.status(200).json({ 
            token, 
            user: {
                id: donor._id,
                firstName: donor.firstName,
                lastName: donor.lastName,
                email: donor.email,
                userType: donor.userType
            },
            message: "Login successful" 
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).send("Server error");
    }
});

module.exports = router;
