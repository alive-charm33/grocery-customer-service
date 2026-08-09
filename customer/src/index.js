const app = require('./app');
const { PORT } = require('./config');
const databaseConnection = require('./database/connection');

const startServer = async () => {
    // Connect to database
    await databaseConnection();

    app.listen(PORT, () => {
        console.log(`Customer service is running on port ${PORT}`);
    })
    .on('error', (err) => {
        console.error('Error starting server:', err.message);
        process.exit(1);
    });
};

startServer();
