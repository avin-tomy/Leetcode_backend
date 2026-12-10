const redisClient = require('../config/redis');

const windowLimiter = ({ keyPrefix, limit, windowSeconds, message }) => async (req, res, next) => {
    try {
        const id = req.result?._id?.toString() || req.ip;
        const key = `${keyPrefix}:${id}`;
        const count = await redisClient.incr(key);
        if (count === 1) {
            await redisClient.expire(key, windowSeconds);
        }
        if (count > limit) {
            return res.status(429).json({ message });
        }
        return next();
    } catch (err) {
        console.error('Rate limiter error:', err.message);
        // Fail open would weaken protection; fail closed with 503 for safety.
        return res.status(503).json({ message: 'Rate limiter unavailable. Please try again.' });
    }
};

const rateLimiter = windowLimiter({
    keyPrefix: 'submitRun',
    limit: 1,
    windowSeconds: 10,
    message: 'Please wait 10 seconds before the next run/submission.',
});

const authRateLimiter = async (req, res, next) => {
    try {
        const key = `authAttempt:${req.ip}`;
        const attempts = await redisClient.incr(key);
        if (attempts === 1) {
            await redisClient.expire(key, 60);
        }
        if (attempts > 10) {
            return res.status(429).json({ message: 'Too many attempts. Please try again in a minute.' });
        }
        return next();
    } catch (err) {
        console.error('Auth rate limiter error:', err.message);
        return res.status(503).json({ message: 'Rate limiter unavailable. Please try again.' });
    }
};

const aiRateLimiter = windowLimiter({
    keyPrefix: 'aiChat',
    limit: 20,
    windowSeconds: 60,
    message: 'Too many AI requests. Please wait a minute and try again.',
});

module.exports = { rateLimiter, authRateLimiter, aiRateLimiter };
