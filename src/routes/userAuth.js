const express = require('express');
const {registerUser,loginUser,logoutUser,registerAdmin,deleteUser,fetchProfile,checkAuth} = require('../controllers/userAuthControllers');
const userAuthenticator = require('../middleware/userAutenticator');
const adminAuthenticator = require('../middleware/adminAuthenticator');
const { authRateLimiter } = require('../middleware/rateLimiter');

const authRouter = express.Router();

authRouter.post('/register',authRateLimiter,registerUser);

authRouter.post('/login',authRateLimiter,loginUser);

authRouter.post('/logout',userAuthenticator,logoutUser);

authRouter.get('/profile',userAuthenticator,fetchProfile);

authRouter.post('/registerAdmin',adminAuthenticator,registerAdmin);

authRouter.delete('/deleteUser',userAuthenticator,deleteUser);

authRouter.get('/checkAuth',userAuthenticator,checkAuth);

module.exports = authRouter;