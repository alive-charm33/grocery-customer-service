const mongoose = require('mongoose');
const { MONGO_URI } = require('../config');

module.exports = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('MongoDB connected successfully...');
    } catch (error) {
        console.error('Database connection error:', error.message);
        console.log('Retrying database connection in 5 seconds...');
        setTimeout(async () => {
            await module.exports();
        }, 5000);
    }
};
