const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname))); // Serve static files

// Handle form submission
app.post('/register', (req, res) => {
    const { name, email, password } = req.body;

    // Create a new user object
    const newUser  = {
        name,
        email,
        password
    };

    // Read existing data from data.json
    fs.readFile('data.json', 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: 'Error reading data file' });
        }

        // Parse existing data or initialize an empty array
        const users = data ? JSON.parse(data) : [];

        // Add the new user to the array
        users.push(newUser );

        // Write the updated array back to data.json
        fs.writeFile('data.json', JSON.stringify(users, null, 2), (err) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ message: 'Error writing to data file' });
            }

            // Respond to the client
            res.json({ message: 'Registration successful!' });
        });
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});