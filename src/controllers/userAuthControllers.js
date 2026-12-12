const User = require('../models/user');
const validate = require('../utils/validate');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const redisClient = require('../config/redis');
const validator = require('validator');

// SameSite=None is only needed when the frontend lives on a different site than the API.
// For single-service deploys set COOKIE_SAMESITE=lax, which also blocks cross-site request forgery.
const isProduction = process.env.NODE_ENV === 'production';
const sameSite = (process.env.COOKIE_SAMESITE || (isProduction ? 'none' : 'lax')).toLowerCase();

const clearCookieOptions = {
    httpOnly: true,
    // Browsers reject SameSite=None cookies that aren't Secure.
    secure: isProduction || sameSite === 'none',
    sameSite,
};

const cookieOptions = {
    ...clearCookieOptions,
    maxAge: 1000 * 60 * 60, // 1 hour
};

const buildUserPayload = (person) => ({
    _id: person._id,
    firstName: person.firstName,
    lastName: person.lastName,
    emailId: person.emailId,
    role: person.userType,
});

const signToken = (person) => jwt.sign(
    { _id: person._id, emailId: person.emailId, userType: person.userType },
    process.env.SECRET_KEY,
    { expiresIn: 3600 }
);

const registerUser = async (req, res) => {
    try {
        const mandatoryFields = ['firstName', 'emailId', 'password'];
        const isAllowed = mandatoryFields.every((field) => Object.keys(req.body).includes(field));
        if (!isAllowed) {
            return res.status(400).json({ user: null, message: 'Some fields are missing' });
        }

        validate(req.body);

        const { firstName, lastName, emailId, password } = req.body;
        const existing = await User.findOne({ emailId: emailId.toLowerCase().trim() });
        if (existing) {
            return res.status(409).json({ user: null, message: 'Email is already registered' });
        }

        const passHash = await bcrypt.hash(password, 10);
        const person = await User.create({
            firstName,
            lastName,
            emailId: emailId.toLowerCase().trim(),
            password: passHash,
            userType: 'user',
        });

        const token = signToken(person);
        const reply = buildUserPayload(person);

        res.cookie('token', token, cookieOptions);
        return res.status(201).json({
            user: reply,
            message: 'User registered successfully'
        });
    } catch (err) {
        const status = err.code === 11000 ? 409 : 400;
        const message = err.code === 11000 ? 'Email is already registered' : err.message;
        return res.status(status).json({ user: null, message });
    }
};

const loginUser = async (req, res) => {
    try {
        const mandatoryFields = ['emailId', 'password'];
        const isAllowed = mandatoryFields.every((field) => Object.keys(req.body).includes(field));
        if (!isAllowed) {
            return res.status(400).json({ user: null, message: 'Some fields are missing' });
        }

        const { emailId, password } = req.body;
        if (!validator.isEmail(String(emailId || ''))) {
            return res.status(401).json({ user: null, message: 'Invalid credentials' });
        }

        const person = await User.findOne({ emailId: emailId.toLowerCase().trim() });
        if (!person) {
            return res.status(401).json({ user: null, message: 'Invalid credentials' });
        }

        const match = await bcrypt.compare(password, person.password);
        if (!match) {
            return res.status(401).json({ user: null, message: 'Invalid credentials' });
        }

        const token = signToken(person);
        const reply = buildUserPayload(person);

        res.cookie('token', token, cookieOptions);
        return res.status(200).json({
            user: reply,
            message: 'User logged in successfully'
        });
    } catch (err) {
        return res.status(401).json({ user: null, message: 'Invalid credentials' });
    }
};

const logoutUser = async (req, res) => {
    try {
        const { token } = req.cookies;
        if (token) {
            const payload = jwt.decode(token);
            await redisClient.set(`token:${token}`, 'blocked');
            if (payload?.exp) {
                await redisClient.expireAt(`token:${token}`, payload.exp);
            } else {
                await redisClient.expire(`token:${token}`, 3600);
            }
        }

        res.clearCookie('token', clearCookieOptions);
        return res.status(200).json({ message: 'User logged out successfully' });
    } catch (err) {
        return res.status(500).json({ message: 'Failed to logout' });
    }
};

const fetchProfile = async (req, res) => {
    try {
        const { _id, firstName, lastName, emailId, userType, problemsSolved, createdAt } = req.result;
        const userProfile = { _id, firstName, lastName, emailId, userType, problemsSolved, createdAt };
        return res.status(200).json(userProfile);
    } catch (err) {
        return res.status(500).json({ message: 'Failed to fetch profile' });
    }
};

const registerAdmin = async (req, res) => {
    try {
        const mandatoryFields = ['firstName', 'emailId', 'password'];
        const isAllowed = mandatoryFields.every((field) => Object.keys(req.body).includes(field));
        if (!isAllowed) {
            return res.status(400).json({ message: 'Some fields are missing' });
        }

        validate(req.body);

        const { firstName, lastName, emailId, password } = req.body;
        const existing = await User.findOne({ emailId: emailId.toLowerCase().trim() });
        if (existing) {
            return res.status(409).json({ message: 'Email is already registered' });
        }
        const passHash = await bcrypt.hash(password, 10);

        await User.create({
            firstName,
            lastName,
            emailId: emailId.toLowerCase().trim(),
            password: passHash,
            userType: 'admin',
        });

        return res.status(201).json({ message: 'Admin registered successfully' });
    } catch (err) {
        const status = err.code === 11000 ? 409 : 400;
        const message = err.code === 11000 ? 'Email is already registered' : err.message;
        return res.status(status).json({ message });
    }
};

const deleteUser = async (req, res) => {
    try {
        const userId = req.result._id;
        await User.findByIdAndDelete(userId);
        return res.status(200).json({ message: 'User deleted successfully' });
    } catch (err) {
        return res.status(500).json({ message: 'Failed to delete user' });
    }
};

const checkAuth = async (req, res) => {
    const reply = buildUserPayload(req.result);
    return res.status(200).json({
        user: reply,
        message: 'User is authenticated'
    });
};

module.exports = { registerUser, loginUser, logoutUser, registerAdmin, deleteUser, fetchProfile, checkAuth };
