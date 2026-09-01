const { createClient } = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: 'redis-11600.crce300.ap-south-1-2.ec2.cloud.redislabs.com',
        port: 11600,
    }
});

module.exports = redisClient;

