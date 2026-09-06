const express = require('express');
const userAuthenticator = require('../middleware/userAutenticator');
const { submitProblem,runProblem } = require('../controllers/userSubmissionControllers');
const { rateLimiter } = require('../middleware/rateLimiter');

const submissionRouter = express.Router();

submissionRouter.post('/submit/:id',userAuthenticator,rateLimiter,submitProblem);
submissionRouter.post('/run/:id',userAuthenticator,rateLimiter,runProblem);

module.exports = submissionRouter;