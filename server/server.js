
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const contactRoutes = require('./routes/contactRoutes');

const app = express();

// Middleware
app.use(cors({
    origin: [
        'http://localhost:5173',
        process.env.CLIENT_URL
    ].filter(Boolean)
}));

app.use(express.json());

app.use('/api/contact', contactRoutes);

// Test API route
app.get('/api/health', (req, res) => {
    res.status(200).json({
        message: 'Portfolio API is working!',
        status: 'success'
    });
});

// Server configuration
const PORT = process.env.PORT || 3000;

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});
