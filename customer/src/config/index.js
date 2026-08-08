require("dotenv").config();

const config = {
    PORT: process.env.PORT || 8001,
    MONGO_URI: process.env.MONGO_URI,
    APP_SECRET: process.env.APP_SECRET,
    MSG_QUEUE_URL: process.env.MSG_QUEUE_URL,
    EXCHANGE_NAME: process.env.EXCHANGE_NAME,
};

module.exports = config;