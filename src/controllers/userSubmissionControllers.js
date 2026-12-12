const Problem = require('../models/problem');
const Submission = require('../models/submission');
const User = require('../models/user');
const { getLanguageId, runBatch } = require('../utils/userProblemUtils');
const redisClient = require('../config/redis');
const { SUPPORTED_LANGUAGES } = require('../config/languages');
const { assembleSource, remapResult } = require('../utils/codeAssembly');

const buildTestCases = (testCases, languageId, sourceCode) => testCases.map((tc) => ({
    language_id: languageId,
    source_code: sourceCode,
    stdin: tc.input,
    expected_output: tc.output,
}));

// Wraps the user's code in the problem's hidden driver, runs it, and maps error line numbers
// back to the user's code. The stored submission keeps only what the user wrote.
const judge = async (problem, testCases, language, code) => {
    const assembled = assembleSource(problem.driverCode, language, code);
    const batchResult = await runBatch(buildTestCases(testCases, getLanguageId(language), assembled.source));
    return batchResult.map((result) => remapResult(result, language, assembled));
};

const summarizeResults = (batchResult) => {
    let testCasesPassed = 0;
    let runtime = 0;
    let memory = 0;
    let status = 'accepted';
    let errorMessage = '';

    for (const result of batchResult) {
        if (result.status_id === 3) {
            testCasesPassed++;
            runtime += parseFloat(result.time || 0);
            memory = Math.max(memory, Number(result.memory || 0));
        } else if (result.status_id === 4) {
            status = 'wrong';
            errorMessage = result.stderr || result.compile_output || result.message || result.status?.description || 'Wrong answer';
        } else if (result.status_id === 5) {
            status = 'error';
            errorMessage = result.compile_output || result.stderr || result.message || result.status?.description || 'Time limit exceeded';
        } else if (result.status_id === 6) {
            status = 'error';
            errorMessage = result.compile_output || result.stderr || result.message || 'Compilation error';
        } else {
            status = 'error';
            errorMessage = result.stderr || result.compile_output || result.message || result.status?.description || 'Runtime error';
        }
    }

    // Round runtime to 3 decimals for display consistency
    runtime = Number(runtime.toFixed(3));

    return { testCasesPassed, runtime, memory, status, errorMessage: errorMessage || 'No error' };
};

const submitProblem = async (req, res) => {
    // Declared outside try so the catch block can close out a half-finished submission.
    let submissionResult = null;
    try {
        const userId = req.result._id;
        const problemId = req.params.id;

        if (!problemId) {
            return res.status(400).json({ message: 'Problem Id is missing' });
        }

        const { code, language } = req.body;
        if (!code || !language) {
            return res.status(400).json({ message: 'Code and language are required' });
        }
        if (!SUPPORTED_LANGUAGES.includes(String(language).toLowerCase())) {
            return res.status(400).json({ message: 'Unsupported language' });
        }

        const lang = String(language).toLowerCase();
        const problem = await Problem.findById(problemId).select('hiddenTestCases driverCode');
        if (!problem) {
            return res.status(404).json({ message: 'Problem not found' });
        }
        if (!problem.hiddenTestCases || problem.hiddenTestCases.length === 0) {
            return res.status(400).json({ message: 'Problem has no hidden test cases configured' });
        }

        submissionResult = await Submission.create({
            userId,
            problemId,
            code,
            language: lang,
            status: 'pending',
            totalTestCases: problem.hiddenTestCases.length,
        });

        const batchResult = await judge(problem, problem.hiddenTestCases, lang, code);

        const summary = summarizeResults(batchResult);
        submissionResult.status = summary.status;
        submissionResult.testCasesPassed = summary.testCasesPassed;
        submissionResult.runtime = summary.runtime;
        submissionResult.memory = summary.memory;
        submissionResult.errorMessage = summary.errorMessage;
        await submissionResult.save();

        const accepted = submissionResult.status === 'accepted';
        if (accepted) {
            const alreadySolved = (req.result.problemsSolved || []).some((id) => id.toString() === problemId.toString());
            if (!alreadySolved) {
                await User.findByIdAndUpdate(userId, { $addToSet: { problemsSolved: problemId } });
                req.result.problemsSolved.push(problemId);
            }
            try {
                await redisClient.del(`cache:user:${userId}:solved`);
            } catch (cacheErr) {
                console.error('Solved cache invalidation error:', cacheErr.message);
            }
        }

        return res.status(201).json({
            accepted,
            totalTestCases: submissionResult.totalTestCases,
            passedTestCases: submissionResult.testCasesPassed,
            runtime: submissionResult.runtime,
            memory: submissionResult.memory,
            error: submissionResult.errorMessage,
            status: submissionResult.status,
        });
    } catch (err) {
        console.error('Submit problem error:', err.message);
        if (submissionResult && submissionResult.status === 'pending') {
            try {
                submissionResult.status = 'error';
                submissionResult.errorMessage = err.message || 'Judging failed';
                await submissionResult.save();
            } catch (saveErr) {
                console.error('Failed to mark submission as errored:', saveErr.message);
            }
        }
        return res.status(500).json({ message: err.message || 'Failed to submit code' });
    }
};

const runProblem = async (req, res) => {
    try {
        const problemId = req.params.id;
        if (!problemId) {
            return res.status(400).json({ message: 'Problem Id is missing' });
        }

        const { code, language } = req.body;
        if (!code || !language) {
            return res.status(400).json({ message: 'Code and language are required' });
        }
        if (!SUPPORTED_LANGUAGES.includes(String(language).toLowerCase())) {
            return res.status(400).json({ message: 'Unsupported language' });
        }

        const lang = String(language).toLowerCase();
        const problem = await Problem.findById(problemId).select('visibleTestCases driverCode');
        if (!problem) {
            return res.status(404).json({ message: 'Problem not found' });
        }
        if (!problem.visibleTestCases || problem.visibleTestCases.length === 0) {
            return res.status(400).json({ message: 'Problem has no visible test cases configured' });
        }

        const batchResult = await judge(problem, problem.visibleTestCases, lang, code);

        let runtime = 0;
        let memory = 0;
        let success = true;
        let errorMessage = null;

        const testCases = batchResult.map((result, idx) => {
            const passed = result.status_id === 3;
            if (passed) {
                runtime += parseFloat(result.time || 0);
                memory = Math.max(memory, Number(result.memory || 0));
            } else {
                success = false;
                if (!errorMessage) {
                    errorMessage = result.compile_output || result.stderr || result.message || result.status?.description || 'Test case failed';
                }
            }
            return {
                stdin: problem.visibleTestCases[idx]?.input,
                expected_output: problem.visibleTestCases[idx]?.output,
                stdout: result.stdout || '',
                status_id: result.status_id,
                status: result.status?.description || '',
                compile_output: result.compile_output || null,
                stderr: result.stderr || null,
                time: result.time || null,
                memory: result.memory || null,
            };
        });

        return res.status(200).json({
            success,
            testCases,
            runtime: Number(runtime.toFixed(3)),
            memory,
            error: errorMessage,
        });
    } catch (err) {
        console.error('Run problem error:', err.message);
        return res.status(500).json({ message: err.message || 'Failed to run code' });
    }
};

module.exports = { submitProblem, runProblem };
