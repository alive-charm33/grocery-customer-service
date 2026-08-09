const express = require('express');
const cors = require('cors');
const customerApi = require('./api/customer');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(express.json());
app.use(cors());

// Health Check route
app.get('/health', (req, res) => {
    return res.status(200).json({ status: 'OK', service: 'Customer Service' });
});

// Load routes
customerApi(app);

// Error Handling
app.use(errorHandler);

module.exports = app;
