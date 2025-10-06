// routes/viewRoutes.js

const express = require('express');
const router = express.Router();

// --- ADMIN ROUTES ---
// Route to render the main Admin Dashboard
router.get('/admin/dashboard', (req, res) => {
    // Renders views/admin/dashboard.ejs
    res.render('admin/dashboard', { title: 'Admin Dashboard - Live Map' });
});

// --- USER ROUTES ---
// Route to render the User Booking Page (mobile-optimized)
router.get('/user/booking', (req, res) => {
    // Renders views/user/booking.ejs
    res.render('user/booking', { title: 'Book Ambulance' });
});

// Add other view routes here as the project grows (e.g., /user/tracking, /driver/live-trip)

module.exports = router;
