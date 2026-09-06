const User = require('../models/user');
const validate = require('../utils/validate');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const redisClient = require('../config/redis');
const validator = require('validator');

const registerUser = async(req,res)=>{
try{
    const mandatoryFields = ['firstName','emailId','password'];

    const isAllowed = mandatoryFields.every((field)=>Object.keys(req.body).includes(field));
    if(!isAllowed){
        throw new Error("Some fields are missing");
    }

    validate(req.body);

    const { firstName,lastName,emailId,password } = req.body;

    const passHash = await bcrypt.hash(password,10);

    const person = await User.create({
        firstName,
        lastName,
        emailId,
        password:passHash,
        userType:'user',
    });

    const token = jwt.sign({_id:person._id,emailId:person.emailId,userType:person.userType},process.env.SECRET_KEY,{expiresIn:3600});
    
    const reply = {
        _id:person._id,
        firstName:person.firstName,
        emailId:person.emailId,
        role:person.userType
    }

    res.cookie('token',token,{maxAge:1000*3600});
    res.status(201).json({
        user:reply,
        message:'User registered successfully'
    })
}
catch(err){
    res.status(400).json({
        user: null,
        message: err.message
    });
}

}

const loginUser = async(req,res)=>{
try{
    const mandatoryFields = ['emailId','password'];

    const isAllowed = mandatoryFields.every((field)=>Object.keys(req.body).includes(field));
    if(!isAllowed){
        throw new Error("Some fields are missing");
    }

    const {emailId,password} = req.body;

    const validEmail = validator.isEmail(emailId);
    if(!validEmail){
        throw new Error('Invalid  credentials');
    }

    const person = await User.findOne({emailId:emailId});
    if(!person){
        throw new Error('Invalid  credentials');
    }

    const match = await bcrypt.compare(password,person.password);
    if(!match){
        throw new Error('Invalid  credentials');
    }

    const token = jwt.sign({_id:person._id,emailId:person.emailId,userType:person.userType},process.env.SECRET_KEY,{expiresIn:3600});

    const reply = {
        _id:person._id,
        firstName:person.firstName,
        emailId:person.emailId,
        role:person.userType
    }

    res.cookie('token',token,{maxAge:1000*3600});
    res.status(200).json({
        user:reply,
        message:'User loggedin successfully'
    })

}
catch(err){
    res.status(401).json({
        user: null,
        message: err.message
    });
}

}

const logoutUser = async(req,res)=>{
try{
    const {token} = req.cookies;
    const payload = jwt.decode(token);

    await redisClient.set(`token:${token}`,'blocked');
    await redisClient.expireAt(`token:${token}`,payload.exp);
    
    res.cookie('token',null,{maxAge:0});
    res.status(200).send('User logged out succesfully');
}
catch(err){
    res.status(400).send('Error: '+err.message);
}

}

const fetchProfile = async(req,res)=>{

    const { _id,firstName,lastName,emailId,userType,problemsSolved,createdAt } = req.result;
    const userProfile = {_id,firstName,lastName,emailId,userType,problemsSolved,createdAt};

    res.status(200).send(userProfile);

}

const registerAdmin = async(req,res)=>{
try{
    const mandatoryFields = ['firstName','emailId','password'];

    const isAllowed = mandatoryFields.every((field)=>Object.keys(req.body).includes(field));
    if(!isAllowed){
        throw new Error("Some fields are missing");
    }

    validate(req.body);

    const { firstName,lastName,emailId,password } = req.body;

    const passHash = await bcrypt.hash(password,10);

    await User.create({
        firstName,
        lastName,
        emailId,
        password:passHash,
        userType:'admin',
    });

    res.status(201).send("Admin registered successfully");
}
catch(err){
    res.status(400).send('Error: '+err.message);
}

}

const deleteUser = async(req,res)=>{
try{
    const userId = req.result._id;
    await User.findOneAndDelete({ _id:userId });

    res.status(200).send('User deleted successfully');

}
catch(err){
    res.status(500).send('Error: '+err);
}

}

const checkAuth = async(req,res)=>{
    const reply = {
        _id:req.result._id,
        firstName:req.result.firstName,
        emailId:req.result.emailId,
        role:req.result.userType
    }
    res.status(200).json({
        user:reply,
        message:'User is authenticated'
    })
}

module.exports = {registerUser,loginUser,logoutUser,registerAdmin,deleteUser,fetchProfile,checkAuth};