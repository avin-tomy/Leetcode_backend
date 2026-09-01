const jwt = require('jsonwebtoken');
const User = require('../models/user');
const redisClient = require('../config/redis');

const adminAuthenticator = async(req,res,next)=>{
try{
    const {token} = req.cookies;
    if(!token){
        throw new Error("Token is missing");
    }

    const payload = jwt.verify(token,process.env.SECRET_KEY);
    if(!payload){
        throw new Error("Invalid token");
    }

    const isBlocked = await redisClient.exists(`token:${token}`);
    if(isBlocked){
        throw new Error("Invalid token");
    }

    const {_id} = payload;
    const person = await User.findById(_id);
    if(!person){
        throw new Error('User does not exist');
    }

    if(person.userType !== 'admin'){
        throw new Error('User is not a admin');
    }

    req.result = person;
    next();
}
catch(err){
    res.status(200).json({
        user: null,
        message: err.message
    });
}

}

module.exports = adminAuthenticator;