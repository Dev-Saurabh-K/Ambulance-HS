// server.js - Main Express application entry point

// 1. Core Imports
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Import route modules (we will fill these in later)
const viewRoutes = require('./routes/viewRoutes');
// const apiRoutes = require('./routes/apiRoutes'); // For later use

// 2. Middleware and Configuration
// Set EJS as the templating engine
app.set('view engine', 'ejs');
// Set the path where EJS templates live
app.set('views', path.join(__dirname, 'views'));

// Serve static files (CSS, JS, images) from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Middleware to parse incoming request bodies (for forms/API calls)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// 3. Routing
// Use the view routes module for all main page requests
app.use('/', viewRoutes);

// Example: Use the API routes module for AJAX/Fetch requests
// app.use('/api', apiRoutes);
app.get('/',(req,res)=>{
    res.render('user/booking')
})



// 4. Server Listener
app.listen(PORT, () => {
    console.log(`\n✅ Express server running at http://localhost:${PORT}`);
    console.log(`\n💡 To view the Admin Dashboard, visit http://localhost:${PORT}/admin/dashboard`);
});

// Basic Error Handling
app.use((req, res) => {
    res.status(404).send("404: Page Not Found!");
});
