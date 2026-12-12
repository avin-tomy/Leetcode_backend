const redisClient = require('../config/redis');

// Fixed-window limiter. SET NX EX creates the window with its expiry and INCR counts the
// request in one MULTI transaction, so a key can never be left without a TTL (which would
// lock the user out permanently).
const windowLimiter = ({ keyPrefix, limit, windowSeconds, message, byIpOnly = false }) => async (req, res, next) => {
    try {
        const id = byIpOnly ? req.ip : (req.result?._id?.toString() || req.ip);
        const key = `${keyPrefix}:${id}`;
        const [, count] = await redisClient
            .multi()
            .set(key, '0', { NX: true, EX: windowSeconds })
            .incr(key)
            .exec();
        if (count > limit) {
            return res.status(429).json({ message });
        }
        return next();
    } catch (err) {
        console.error('Rate limiter error:', err.message);
        // Fail closed: failing open would remove protection whenever Redis is down.
        return res.status(503).json({ message: 'Rate limiter unavailable. Please try again.' });
    }
};

// Run and Submit are limited separately so "Run, then Submit" doesn't trip the limiter.
const runRateLimiter = windowLimiter({
    keyPrefix: 'run',
    limit: 1,
    windowSeconds: 5,
    message: 'Please wait 5 seconds before running again.',
});

const submitRateLimiter = windowLimiter({
    keyPrefix: 'submit',
    limit: 1,
    windowSeconds: 10,
    message: 'Please wait 10 seconds before submitting again.',
});

const authRateLimiter = windowLimiter({
    keyPrefix: 'authAttempt',
    limit: 10,
    windowSeconds: 60,
    message: 'Too many attempts. Please try again in a minute.',
    byIpOnly: true,
});

const aiRateLimiter = windowLimiter({
    keyPrefix: 'aiChat',
    limit: 20,
    windowSeconds: 60,
    message: 'Too many AI requests. Please wait a minute and try again.',
});

module.exports = { runRateLimiter, submitRateLimiter, authRateLimiter, aiRateLimiter };
