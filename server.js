const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve all static files from current directory

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cdms';
mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB Connected Successfully'))
.catch(err => console.log('❌ MongoDB Connection Error:', err));

// Import Routes
const restaurantRoutes = require('./routes/restaurants');
const foodDonationRoutes = require('./routes/food_donations');
const donorRoutes = require('./routes/donors'); // NEW

// API Routes
app.use('/api/restaurants', restaurantRoutes);
app.use('/api/food_donations', foodDonationRoutes);
app.use('/api/donors', donorRoutes); // NEW

// Mock Organizations endpoint (replace with real data later)
app.get('/api/organizations/all', (req, res) => {
    res.json([
        { _id: '1', name: 'Hope Foundation' },
        { _id: '2', name: 'Food Bank Network' },
        { _id: '3', name: 'Community Helpers' },
        { _id: '4', name: 'Meals on Wheels' },
        { _id: '5', name: 'City Food Rescue' }
    ]);
});

// Serve HTML files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
