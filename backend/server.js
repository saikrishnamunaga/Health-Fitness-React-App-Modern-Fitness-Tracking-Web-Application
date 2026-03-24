const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory data storage (replace with database for production)
let messages = [];
let users = [];

// Routes

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'Server is running' });
});

// Get all messages
app.get('/api/messages', (req, res) => {
    res.json({ success: true, data: messages });
});

// Get all users
app.get('/api/users', (req, res) => {
    res.json({ success: true, data: users });
});

// Create a new message (contact form submission)
app.post('/api/messages', (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ 
            success: false, 
            error: 'All fields are required' 
        });
    }

    const newMessage = {
        id: messages.length + 1,
        name,
        email,
        message,
        timestamp: new Date().toISOString()
    };

    messages.push(newMessage);

    res.status(201).json({ 
        success: true, 
        message: 'Message received successfully',
        data: newMessage
    });
});

// Create a new user
app.post('/api/users', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ 
            success: false, 
            error: 'Name and email are required' 
        });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);

    res.status(201).json({ 
        success: true, 
        message: 'User created successfully',
        data: newUser
    });
});

// Get a specific message by ID
app.get('/api/messages/:id', (req, res) => {
    const message = messages.find(m => m.id === parseInt(req.params.id));
    
    if (!message) {
        return res.status(404).json({ 
            success: false, 
            error: 'Message not found' 
        });
    }

    res.json({ success: true, data: message });
});

// Delete a message
app.delete('/api/messages/:id', (req, res) => {
    const index = messages.findIndex(m => m.id === parseInt(req.params.id));
    
    if (index === -1) {
        return res.status(404).json({ 
            success: false, 
            error: 'Message not found' 
        });
    }

    const deletedMessage = messages.splice(index, 1);

    res.json({ 
        success: true, 
        message: 'Message deleted successfully',
        data: deletedMessage[0]
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        success: false, 
        error: 'Internal server error' 
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
