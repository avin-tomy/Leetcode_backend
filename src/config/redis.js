const { createClient } = require('redis');

const redisUrl = process.env.REDIS_URL;

const redisClient = redisUrl
    ? createClient({ url: redisUrl })
    : createClient({
        username: process.env.REDIS_USERNAME || 'default',
        password: process.env.REDIS_PASSWORD,
        socket: {
            host: process.env.REDIS_HOST || '127.0.0.1',
            port: process.env.REDIS_PORT ? Number(process.env.REDIS_PORT) : 6379,
        }
    });

redisClient.on('error', (err) => {
    console.error('Redis client error:', err.message);
});

module.exports = redisClient;
