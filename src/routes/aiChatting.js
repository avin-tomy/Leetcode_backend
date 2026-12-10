const express = require('express');
const userAuthenticator = require('../middleware/userAutenticator');
const { aiChat } = require('../controllers/aiChattingControllers');
const { aiRateLimiter } = require('../middleware/rateLimiter');

const aiRouter = express.Router();

aiRouter.post('/chat', userAuthenticator, aiRateLimiter, aiChat);

module.exports = aiRouter;
