const express = require('express');
const adminAuthenticator = require('../middleware/adminAuthenticator');
const {generateUploadSignature,saveVideoMetadata,deleteVideo} = require('../controllers/videoSolutionControllers');

const videoRouter = express.Router();

videoRouter.get('/upload/:problemId',adminAuthenticator,generateUploadSignature);
videoRouter.post('/save',adminAuthenticator,saveVideoMetadata);
videoRouter.delete('/delete/:problemId',adminAuthenticator,deleteVideo);

module.exports = videoRouter;