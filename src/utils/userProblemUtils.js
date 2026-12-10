const axios = require('axios');

const LANGUAGE_MAP = {
    cpp: 54,
    'c++': 54,
    java: 62,
    javascript: 63,
    js: 63,
};

const getLanguageId = (language) => {
    const id = LANGUAGE_MAP[String(language || '').toLowerCase()];
    if (!id) {
        throw new Error(`Unsupported language: ${language}`);
    }
    return id;
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const submitBatch = async (submissions) => {
    const options = {
        method: 'POST',
        url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
        params: { base64_encoded: 'false' },
        headers: {
            'x-rapidapi-key': process.env.JUDGE0_API_KEY,
            'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
            'Content-Type': 'application/json'
        },
        data: { submissions }
    };

    try {
        const response = await axios.request(options);
        if (!Array.isArray(response.data)) {
            throw new Error('Invalid Judge0 response');
        }
        return response.data;
    } catch (error) {
        console.error('Judge0 submit error:', error.response?.data || error.message);
        throw new Error('Failed to submit code to Judge0');
    }
};

const getBatchResult = async (tokens) => {
    const tokenString = tokens.join(',');
    const options = {
        method: 'GET',
        url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
        params: {
            tokens: tokenString,
            base64_encoded: 'false',
            fields: 'token,status_id,status,stdout,stderr,compile_output,message,time,memory'
        },
        headers: {
            'x-rapidapi-key': process.env.JUDGE0_API_KEY,
            'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
        }
    };

    const maxAttempts = 20;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
        await sleep(1000);
        try {
            const response = await axios.request(options);
            const batchResult = response.data;
            if (!batchResult || !Array.isArray(batchResult.submissions)) {
                throw new Error('Judge0 did not return a valid batch result');
            }

            const isFinished = batchResult.submissions.every((obj) => obj.status_id >= 3);
            if (isFinished) {
                return batchResult.submissions;
            }
        } catch (error) {
            if (attempt === maxAttempts - 1) {
                console.error('Judge0 poll error:', error.response?.data || error.message);
                throw new Error('Failed to fetch Judge0 results');
            }
        }
    }

    throw new Error('Judge0 took too long to process the submission');
};

module.exports = { getLanguageId, submitBatch, getBatchResult };
