const express = require('express');
const userAuthenticator = require('../middleware/userAutenticator');
const {aiChat} = require('../controllers/aiChattingControllers');

const aiRouter = express.Router();

aiRouter.post('/chat',userAuthenticator,aiChat);

module.exports = aiRouter;