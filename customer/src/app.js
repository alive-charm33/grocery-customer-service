const express = require('express');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

// Health Check route to verify setup
app.get('/health', (req, res) => {
    return res.status(200).json({ status: 'OK', service: 'Customer Service' });
});

module.exports = app;
