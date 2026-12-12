const express = require('express');
const userAuthenticator = require('../middleware/userAutenticator');
const adminAuthenticator = require('../middleware/adminAuthenticator');
const validateObjectId = require('../middleware/validateObjectId');
const { createProblem,updateProblem,deleteProblem,fetchProblem,fetchAllProblem,fetchSolvedProblem,fetchProblemSubmission } = require('../controllers/userProblemControllers')

const problemRouter = express.Router();

problemRouter.post('/create',adminAuthenticator,createProblem);
problemRouter.put('/update/:id',adminAuthenticator,validateObjectId('id'),updateProblem);
problemRouter.delete('/delete/:id',adminAuthenticator,validateObjectId('id'),deleteProblem);

problemRouter.get('/fetch/:id',userAuthenticator,validateObjectId('id'),fetchProblem);
problemRouter.get('/fetchAll',userAuthenticator,fetchAllProblem);
problemRouter.get('/fetchSolved',userAuthenticator,fetchSolvedProblem);
problemRouter.get('/fetchSubmission/:pid',userAuthenticator,validateObjectId('pid'),fetchProblemSubmission);

module.exports = problemRouter;