module.exports = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';
    
    console.error(`[Error] ${statusCode} - ${message}`);
    
    return res.status(statusCode).json({
        success: false,
        message
    });
};
