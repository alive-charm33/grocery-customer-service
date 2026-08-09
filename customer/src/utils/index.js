const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { APP_SECRET } = require('../config');

module.exports.GenerateSalt = async () => {
    return await bcrypt.genSalt();
};

module.exports.GeneratePassword = async (password, salt) => {
    return await bcrypt.hash(password, salt);
};

module.exports.ValidatePassword = async (enteredPassword, savedPassword, salt) => {
    const hashed = await this.GeneratePassword(enteredPassword, salt);
    return hashed === savedPassword;
};

module.exports.GenerateSignature = async (payload) => {
    try {
        return jwt.sign(payload, APP_SECRET, { expiresIn: '1d' });
    } catch (error) {
        console.error('Error generating signature:', error);
        throw error;
    }
};

module.exports.ValidateSignature = async (req) => {
    try {
        const authHeader = req.get('Authorization');
        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.split(' ')[1];
            const payload = jwt.verify(token, APP_SECRET);
            req.user = payload;
            return true;
        }
        return false;
    } catch (error) {
        console.error('Signature validation error:', error.message);
        return false;
    }
};
