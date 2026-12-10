const jwt = require('jsonwebtoken');
const User = require('../models/user');
const redisClient = require('../config/redis');

const adminAuthenticator = async (req, res, next) => {
    try {
        const { token } = req.cookies;
        if (!token) {
            return res.status(401).json({ user: null, message: 'Authentication required' });
        }

        let payload;
        try {
            payload = jwt.verify(token, process.env.SECRET_KEY);
        } catch (err) {
            return res.status(401).json({ user: null, message: 'Invalid or expired token' });
        }

        const isBlocked = await redisClient.exists(`token:${token}`);
        if (isBlocked) {
            return res.status(401).json({ user: null, message: 'Session expired. Please log in again.' });
        }

        const person = await User.findById(payload._id);
        if (!person) {
            return res.status(401).json({ user: null, message: 'User does not exist' });
        }

        if (person.userType !== 'admin') {
            return res.status(403).json({ user: null, message: 'Admin access required' });
        }

        req.result = person;
        return next();
    } catch (err) {
        console.error('Admin auth error:', err.message);
        return res.status(401).json({ user: null, message: 'Authentication failed' });
    }
};

module.exports = adminAuthenticator;
