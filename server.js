const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

// Fixed require path for User model
const User = require('./models/user');

const app = express();
const PORT = process.env.PORT || 7000;

// MongoDB connection URI
const MONGODB_URI = "mongodb+srv://sanjanahadke22:ss12@cluster0.t8vianz.mongodb.net/regform?retryWrites=true&w=majority";

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Register route
app.post('/api/register', async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;
        if (!name || !email || !password) 
            return res.status(400).json({ error: 'Name, email, password required' });

        const exists = await User.findOne({ email });
        if (exists) 
            return res.status(409).json({ error: 'Email already registered' });

        const user = new User({ name, email, password, phone });
        await user.save();
        res.json({ message: 'User registered' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Login route
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password });
        if (!user) 
            return res.status(401).json({ error: 'Invalid credentials' });

        res.json({ message: 'Login successful' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

app.get(/^\/.*$/, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'signup.html'));
});



// Connect to MongoDB and start server (Mongoose v7+ syntax)
mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log('MongoDB connected');
        app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
    })
    .catch(err => console.error('MongoDB connection error', err));


