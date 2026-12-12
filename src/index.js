require('dotenv').config();

const path = require('path');
const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const connectDatabase = require('./config/db');
const redisClient = require('./config/redis');
const authRouter = require('./routes/userAuth');
const problemRouter = require('./routes/userProblem');
const submissionRouter = require('./routes/userSubmission');
const aiRouter = require('./routes/aiChatting');
const videoRouter = require('./routes/videoSolution');

const app = express();

// Behind a reverse proxy (Railway, Render, Nginx...) req.ip is the proxy's address unless
// Express trusts X-Forwarded-For. Without this, IP-based rate limits are shared by all users.
// TRUST_PROXY = number of proxy hops; defaults to 1 in production, off otherwise.
const trustProxy = process.env.TRUST_PROXY ?? (process.env.NODE_ENV === 'production' ? '1' : '0');
const trustProxyHops = Number(trustProxy);
if (Number.isInteger(trustProxyHops) && trustProxyHops > 0) {
    app.set('trust proxy', trustProxyHops);
}

if (process.env.CORS_ORIGIN) {
    const origins = process.env.CORS_ORIGIN.split(',').map((o) => o.trim()).filter(Boolean);
    app.use(cors({
        origin: origins.length === 1 ? origins[0] : origins,
        credentials: true
    }));
}

app.use(express.json({ limit: '1mb' }));
// Express 5 leaves req.body undefined when no JSON body is sent; normalise it so controllers
// can destructure safely instead of throwing a TypeError.
app.use((req, _res, next) => {
    if (req.body === undefined) req.body = {};
    next();
});
app.use(cookieParser());

app.get('/health', (_req, res) => {
    res.status(200).json({ ok: true });
});

app.use('/userAuth', authRouter);
app.use('/userProblem', problemRouter);
app.use('/userSubmission', submissionRouter);
app.use('/ai', aiRouter);
app.use('/videoSolution', videoRouter);

const frontendDistPath = process.env.FRONTEND_DIST_PATH || path.join(__dirname, '..', 'Frontend', 'dist');
app.use(express.static(frontendDistPath));
app.use((req, res, next) => {
    if (req.path.startsWith('/userAuth') || req.path.startsWith('/userProblem') || req.path.startsWith('/userSubmission') || req.path.startsWith('/ai') || req.path.startsWith('/videoSolution')) {
        return next();
    }
    return res.sendFile(path.join(frontendDistPath, 'index.html'));
});

// Basic error handler
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ message: 'Internal server error' });
});

const initialiseConnection = async () => {
    try {
        if (!process.env.SECRET_KEY) {
            throw new Error('SECRET_KEY is not configured');
        }
        if (!process.env.DB_CONNECTION_STRING) {
            throw new Error('DB_CONNECTION_STRING is not configured');
        }
        await Promise.all([connectDatabase(), redisClient.connect()]);
        console.log('DB and Redis connected');
        const port = process.env.PORT || 3000;
        app.listen(port, () => {
            console.log('Listening on port: ' + port);
        });
    } catch (err) {
        console.error('Startup error:', err.message);
        process.exit(1);
    }
};

initialiseConnection();
