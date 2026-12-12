const express = require('express');
const adminAuthenticator = require('../middleware/adminAuthenticator');
const validateObjectId = require('../middleware/validateObjectId');
const {generateUploadSignature,saveVideoMetadata,deleteVideo} = require('../controllers/videoSolutionControllers');

const videoRouter = express.Router();

videoRouter.get('/upload/:problemId',adminAuthenticator,validateObjectId('problemId'),generateUploadSignature);
videoRouter.post('/save',adminAuthenticator,saveVideoMetadata);
videoRouter.delete('/delete/:problemId',adminAuthenticator,validateObjectId('problemId'),deleteVideo);

module.exports = videoRouter;