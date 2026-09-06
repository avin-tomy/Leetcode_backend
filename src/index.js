require('dotenv').config();

const path = require('path');
const express = require('express');
const cookieParser = require('cookie-parser');
const connectDatabase = require('./config/db');
const redisClient = require('./config/redis');
const authRouter = require('./routes/userAuth');
const problemRouter = require('./routes/userProblem');
const submissionRouter = require('./routes/userSubmission');
const aiRouter = require('./routes/aiChatting');
const videoRouter = require('./routes/videoSolution');
const cors = require('cors');

const app = express();

if(process.env.CORS_ORIGIN){
    app.use(cors({
        origin: process.env.CORS_ORIGIN,
        credentials: true
    }));
}

app.use(express.json());
app.use(cookieParser());

app.use('/userAuth',authRouter);
app.use('/userProblem',problemRouter);
app.use('/userSubmission',submissionRouter);
app.use('/ai',aiRouter);
app.use('/videoSolution',videoRouter);

const frontendDistPath = process.env.FRONTEND_DIST_PATH || path.join(__dirname,'..','Frontend','dist');
app.use(express.static(frontendDistPath));
app.use((req,res)=>{
    res.sendFile(path.join(frontendDistPath,'index.html'));
});

const initialiseConnection = async()=>{
try{
    await Promise.all([connectDatabase(),redisClient.connect()]);
    console.log('DB connected');
    app.listen(process.env.PORT,()=>{
        console.log("Listening on port: "+process.env.PORT);
    })
}
catch(err){
    console.log('Error: '+err.message);
}

}

initialiseConnection();

//To start the server: nodemon ./src/index.js
