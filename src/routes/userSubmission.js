const express = require('express');
const userAuthenticator = require('../middleware/userAutenticator');
const validateObjectId = require('../middleware/validateObjectId');
const { submitProblem,runProblem } = require('../controllers/userSubmissionControllers');
const { runRateLimiter, submitRateLimiter } = require('../middleware/rateLimiter');

const submissionRouter = express.Router();

submissionRouter.post('/submit/:id',userAuthenticator,validateObjectId('id'),submitRateLimiter,submitProblem);
submissionRouter.post('/run/:id',userAuthenticator,validateObjectId('id'),runRateLimiter,runProblem);

module.exports = submissionRouter;