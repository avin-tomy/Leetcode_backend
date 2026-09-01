const express = require('express');
const userAuthenticator = require('../middleware/userAutenticator');
const adminAuthenticator = require('../middleware/adminAuthenticator');
const { createProblem,updateProblem,deleteProblem,fetchProblem,fetchAllProblem,fetchSolvedProblem,fetchProblemSubmission } = require('../controllers/userProblemControllers')

const problemRouter = express.Router();

problemRouter.post('/create',adminAuthenticator,createProblem);
problemRouter.put('/update/:id',adminAuthenticator,updateProblem);
problemRouter.delete('/delete/:id',adminAuthenticator,deleteProblem);

problemRouter.get('/fetch/:id',userAuthenticator,fetchProblem);
problemRouter.get('/fetchAll',userAuthenticator,fetchAllProblem);
problemRouter.get('/fetchSolved',userAuthenticator,fetchSolvedProblem);
problemRouter.get('/fetchSubmission/:pid',userAuthenticator,fetchProblemSubmission);

module.exports = problemRouter;