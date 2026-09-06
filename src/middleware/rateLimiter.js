const redisClient = require('../config/redis');

const rateLimiter = async (req,res,next)=>{
    try{
        const userId = req.result._id;
        const notAllowed = await redisClient.exists(`userId:${userId}`);
        if(notAllowed){
            res.status(429).send('Please wait for 10 seconds before next run/submission of code');
            return;
        }
        await redisClient.set(`userId:${userId}`,'Recently submitted');
        await redisClient.expire(`userId:${userId}`,10);
        next();
    }
    catch(err){
        res.status(500).send('Error: '+err);
    }
}

const authRateLimiter = async (req,res,next)=>{
    try{
        const key = `authAttempt:${req.ip}`;
        const attempts = await redisClient.incr(key);
        if(attempts===1){
            await redisClient.expire(key,60);
        }
        if(attempts>10){
            res.status(429).send('Too many attempts. Please try again in a minute.');
            return;
        }
        next();
    }
    catch(err){
        res.status(500).send('Error: '+err);
    }
}

module.exports = { rateLimiter,authRateLimiter };
