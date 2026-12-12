const { getLanguageId, runBatch } = require('../utils/userProblemUtils');
const Problem = require('../models/problem');
const User = require('../models/user');
const Submission = require('../models/submission');
const SolutionVideo = require('../models/solutionVideo');
const redisClient = require('../config/redis');
const { destroyVideoAsset } = require('../config/cloudinary');
const { assembleSource, validateDrivers } = require('../utils/codeAssembly');
const { topicsOf } = require('../config/topics');

const PROBLEMS_CACHE_KEY = 'cache:problems:all';

const invalidateProblemCaches = async (problemId) => {
    const keys = [PROBLEMS_CACHE_KEY];
    if (problemId) keys.push(`cache:problem:${problemId}`);
    try {
        if (keys.length) await redisClient.del(keys);
    } catch (err) {
        console.error('Cache invalidation error:', err.message);
    }
};

const buildReferenceSubmissions = (problemPayload) => {
    const { visibleTestCases = [], hiddenTestCases = [], referenceSolution = [], driverCode = [] } = problemPayload;
    const submissions = [];

    for (const solution of referenceSolution) {
        const { language, completeCode } = solution;
        const language_id = getLanguageId(language);
        // Reference solutions are written like user code, so they run inside the same hidden driver.
        const { source } = assembleSource(driverCode, language, completeCode);

        for (const testCase of [...visibleTestCases, ...hiddenTestCases]) {
            submissions.push({
                language_id,
                source_code: source,
                stdin: testCase.input,
                expected_output: testCase.output,
            });
        }
    }
    return submissions;
};

const validateReferenceSolutions = async (problemPayload) => {
    const driverError = validateDrivers(problemPayload.driverCode);
    if (driverError) {
        const err = new Error(driverError);
        err.status = 400;
        throw err;
    }
    const submissions = buildReferenceSubmissions(problemPayload);
    if (submissions.length === 0) {
        const err = new Error('Reference solutions and test cases are required');
        err.status = 400;
        throw err;
    }
    const batchResult = await runBatch(submissions);
    return batchResult.every((obj) => obj.status_id === 3);
};

const createProblem = async (req, res) => {
    try {
        const {
            title, difficulty, description, visibleTestCases,
            hiddenTestCases, topics, initialCode, referenceSolution, driverCode = []
        } = req.body;

        const payload = { title, difficulty, description, visibleTestCases, hiddenTestCases, topics, initialCode, referenceSolution, driverCode };
        const isResultGood = await validateReferenceSolutions(payload);
        if (!isResultGood) {
            return res.status(400).json({
                error: true,
                message: 'Problem not created. Reference solution did not pass all test cases.'
            });
        }

        const newProblem = await Problem.create({
            ...payload,
            problemCreator: req.result._id,
        });

        await invalidateProblemCaches(newProblem._id.toString());
        return res.status(201).json({
            error: false,
            message: 'Problem created successfully',
            problemId: newProblem._id,
        });
    } catch (err) {
        console.error('Create problem error:', err.message);
        const status = err.status || (err.name === 'ValidationError' ? 400 : 500);
        return res.status(status).json({ error: true, message: err.message || 'Failed to create problem' });
    }
};

const updateProblem = async (req, res) => {
    try {
        const problemId = req.params.id;
        if (!problemId) {
            return res.status(400).json({ error: true, message: 'Problem Id is missing' });
        }

        const problem = await Problem.findById(problemId);
        if (!problem) {
            return res.status(404).json({ error: true, message: 'Problem not found' });
        }

        const {
            title, difficulty, description, visibleTestCases,
            hiddenTestCases, topics, initialCode, referenceSolution, driverCode = []
        } = req.body;

        const payload = { title, difficulty, description, visibleTestCases, hiddenTestCases, topics, initialCode, referenceSolution, driverCode };
        const isResultGood = await validateReferenceSolutions(payload);
        if (!isResultGood) {
            return res.status(400).json({
                error: true,
                message: 'Problem not updated. Reference solution did not pass all test cases.'
            });
        }

        await Problem.findByIdAndUpdate(problemId, payload, { runValidators: true, new: true });
        await invalidateProblemCaches(problemId);

        return res.status(200).json({
            error: false,
            message: 'Problem updated successfully'
        });
    } catch (err) {
        console.error('Update problem error:', err.message);
        const status = err.status || (err.name === 'ValidationError' ? 400 : 500);
        return res.status(status).json({ error: true, message: err.message || 'Failed to update problem' });
    }
};

const deleteProblem = async (req, res) => {
    try {
        const problemId = req.params.id;
        if (!problemId) {
            return res.status(400).json({ message: 'Problem Id is missing' });
        }

        const deletedProblem = await Problem.findByIdAndDelete(problemId);
        if (!deletedProblem) {
            return res.status(404).json({ message: 'Problem not found' });
        }

        await Submission.deleteMany({ problemId });
        const videos = await SolutionVideo.find({ problemId }).select('publicId');
        await Promise.all(videos.map((v) => destroyVideoAsset(v.publicId)));
        await SolutionVideo.deleteMany({ problemId });
        await User.updateMany({ problemsSolved: problemId }, { $pull: { problemsSolved: problemId } });
        await invalidateProblemCaches(problemId);

        return res.status(200).json({ message: 'Problem deleted successfully' });
    } catch (err) {
        console.error('Delete problem error:', err.message);
        return res.status(500).json({ message: 'Failed to delete problem' });
    }
};

const fetchProblem = async (req, res) => {
    try {
        const problemId = req.params.id;
        if (!problemId) {
            return res.status(400).json({ message: 'Problem Id is missing' });
        }

        const isAdmin = req.result.userType === 'admin';
        const hasSolved = req.result.problemsSolved.some((id) => id.toString() === problemId);
        const cacheKey = `cache:problem:${problemId}`;

        let problemData;
        if (!isAdmin) {
            try {
                const cached = await redisClient.get(cacheKey);
                if (cached) {
                    problemData = JSON.parse(cached);
                }
            } catch (cacheErr) {
                console.error('Problem cache read error:', cacheErr.message);
            }
        }

        if (!problemData) {
            // driverCode is only loaded for admins (who edit it); the non-admin cache never contains it.
            const problem = await Problem.findById(problemId).select(
                'title difficulty description visibleTestCases hiddenTestCases topics topic initialCode referenceSolution'
                + (isAdmin ? ' driverCode' : '')
            );
            if (!problem) {
                return res.status(404).json({ message: 'Problem not found' });
            }
            problemData = problem.toObject();

            if (!isAdmin) {
                try {
                    await redisClient.set(cacheKey, JSON.stringify(problemData), { EX: 300 });
                } catch (cacheErr) {
                    console.error('Problem cache write error:', cacheErr.message);
                }
            }
        }

        // Clone before mutating for role-specific response
        const responseData = JSON.parse(JSON.stringify(problemData));
        responseData.title = responseData.title || responseData.tittle;
        responseData.topics = topicsOf(responseData);
        delete responseData.topic;
        if (!isAdmin) {
            delete responseData.hiddenTestCases;
            delete responseData.driverCode;
        }
        if (!isAdmin && !hasSolved) {
            delete responseData.referenceSolution;
        }

        const video = await SolutionVideo.findOne({ problemId }).select('secureUrl thumbnailUrl duration');
        if (video) {
            responseData.secureUrl = video.secureUrl;
            responseData.thumbnailUrl = video.thumbnailUrl;
            responseData.duration = video.duration;
        }

        return res.status(200).json(responseData);
    } catch (err) {
        console.error('Fetch problem error:', err.message);
        return res.status(500).json({ message: 'Failed to fetch problem' });
    }
};

const fetchAllProblem = async (req, res) => {
    try {
        try {
            const cached = await redisClient.get(PROBLEMS_CACHE_KEY);
            if (cached) {
                return res.status(200).json(JSON.parse(cached));
            }
        } catch (cacheErr) {
            console.error('Problems cache read error:', cacheErr.message);
        }

        // Curated order first (by `order`), then any other problems oldest-first.
        const allProblems = await Problem.find({}).select('title tittle difficulty topics topic order').sort({ createdAt: 1 });
        const rank = (p) => (typeof p.order === 'number' ? p.order : Number.MAX_SAFE_INTEGER);
        const normalized = allProblems
            .map((p) => {
                const obj = p.toObject();
                obj.title = obj.title || obj.tittle;
                obj.topics = topicsOf(obj);
                delete obj.topic;
                return obj;
            })
            .sort((a, b) => rank(a) - rank(b));
        try {
            await redisClient.set(PROBLEMS_CACHE_KEY, JSON.stringify(normalized), { EX: 120 });
        } catch (cacheErr) {
            console.error('Problems cache write error:', cacheErr.message);
        }

        return res.status(200).json(normalized);
    } catch (err) {
        console.error('Fetch all problems error:', err.message);
        return res.status(500).json({ message: 'Failed to fetch problems' });
    }
};

const fetchSolvedProblem = async (req, res) => {
    try {
        const userId = req.result._id;
        const cacheKey = `cache:user:${userId}:solved`;

        try {
            const cached = await redisClient.get(cacheKey);
            if (cached) {
                return res.status(200).json(JSON.parse(cached));
            }
        } catch (cacheErr) {
            console.error('Solved cache read error:', cacheErr.message);
        }

        const user = await User.findById(userId).populate({
            path: 'problemsSolved',
            select: 'title tittle difficulty topics topic',
        });

        const solved = (user?.problemsSolved || []).map((p) => {
            const obj = p.toObject ? p.toObject() : p;
            obj.title = obj.title || obj.tittle;
            obj.topics = topicsOf(obj);
            delete obj.topic;
            return obj;
        });
        try {
            await redisClient.set(cacheKey, JSON.stringify(solved), { EX: 120 });
        } catch (cacheErr) {
            console.error('Solved cache write error:', cacheErr.message);
        }

        return res.status(200).json(solved);
    } catch (err) {
        console.error('Fetch solved problems error:', err.message);
        return res.status(500).json({ message: 'Failed to fetch solved problems' });
    }
};

const fetchProblemSubmission = async (req, res) => {
    try {
        const userId = req.result._id;
        const problemId = req.params.pid;

        const submissions = await Submission.find({ userId, problemId })
            .select('code language status runtime memory errorMessage testCasesPassed totalTestCases createdAt')
            .sort({ createdAt: -1 });

        return res.status(200).json(submissions);
    } catch (err) {
        console.error('Fetch submissions error:', err.message);
        return res.status(500).json({ message: 'Failed to fetch submissions' });
    }
};

module.exports = { createProblem, updateProblem, deleteProblem, fetchProblem, fetchAllProblem, fetchSolvedProblem, fetchProblemSubmission };
