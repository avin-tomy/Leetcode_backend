const { createClient } = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: process.env.REDIS_HOST || 'redis-11600.crce300.ap-south-1-2.ec2.cloud.redislabs.com',
        port: process.env.REDIS_PORT ? Number(process.env.REDIS_PORT) : 11600,
    }
});

module.exports = redisClient;

