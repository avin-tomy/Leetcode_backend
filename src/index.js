require('dotenv').config();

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

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true 
}));

app.use(express.json());
app.use(cookieParser());

app.use('/userAuth',authRouter);
app.use('/userProblem',problemRouter);
app.use('/userSubmission',submissionRouter);
app.use('/ai',aiRouter);
app.use('/videoSolution',videoRouter);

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
