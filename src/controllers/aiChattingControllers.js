const axios = require('axios');
const mongoose = require('mongoose');
const Problem = require('../models/problem');

// Caps keep a single request from running up a large model bill.
const MAX_HISTORY_MESSAGES = 20;
const MAX_MESSAGE_CHARS = 4000;
const MAX_CODE_CHARS = 20000;
const SUPPORTED_LANGUAGES = ['cpp', 'java', 'javascript'];

// Both providers expose an OpenAI-compatible chat completions API, so only the
// URL, model and headers differ. OpenRouter wins when both keys are set.
const getProvider = () => {
    if (process.env.OPENROUTER_API_KEY) {
        return {
            url: 'https://openrouter.ai/api/v1/chat/completions',
            model: process.env.OPENROUTER_MODEL || 'openai/gpt-4o-mini',
            headers: {
                'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': process.env.OPENROUTER_SITE_URL || 'http://localhost:5173',
                'X-Title': process.env.OPENROUTER_APP_NAME || 'CodeLab',
            },
        };
    }
    if (process.env.GEMINI_API_KEY) {
        return {
            url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
            model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
            headers: {
                'Authorization': `Bearer ${process.env.GEMINI_API_KEY}`,
                'Content-Type': 'application/json',
            },
        };
    }
    return null;
};

const aiChat = async (req, res) => {
    try {
        const { messages, problemId, code, language } = req.body;

        if (!Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({ message: 'messages are required' });
        }
        if (!mongoose.isValidObjectId(problemId)) {
            return res.status(400).json({ message: 'A valid problemId is required' });
        }

        const provider = getProvider();
        if (!provider) {
            return res.status(500).json({ message: 'AI is not configured. Set OPENROUTER_API_KEY or GEMINI_API_KEY.' });
        }

        // Problem context comes from the database, never from the client, so users can't
        // rewrite the tutor's instructions by editing the request.
        const problem = await Problem.findById(problemId).select('title tittle description visibleTestCases initialCode');
        if (!problem) {
            return res.status(404).json({ message: 'Problem not found' });
        }
        const title = problem.title || problem.tittle;
        const { description } = problem;
        const visibleTestCases = problem.visibleTestCases.map(({ input, output, explanation }) => ({ input, output, explanation }));
        const initialCode = problem.initialCode.map(({ language: lang, templateCode }) => ({ language: lang, templateCode }));
        const safeLanguage = SUPPORTED_LANGUAGES.includes(language) ? language : null;
        const safeCode = typeof code === 'string' ? code.slice(0, MAX_CODE_CHARS) : '';

        const systemInstruction = `You are a Data Structures and Algorithms tutor helping users solve coding problems.

## CURRENT CODING PROBLEM CONTEXT:
[PROBLEM_TITLE]: ${title || 'N/A'}
[PROBLEM_DESCRIPTION]: ${description || 'N/A'}
[EXAMPLES]: ${JSON.stringify(visibleTestCases || [])}
[STARTER_CODE]: ${JSON.stringify(initialCode || [])}
[USER_LANGUAGE]: ${safeLanguage || 'N/A'}
[USER_CURRENT_CODE]: ${safeCode || 'Not provided'}

## RESPONSE FORMAT:
- Use clear, concise explanations
- Use examples to illustrate concepts
- Break complex explanations into digestible parts
- Always relate back to the current problem context
- Respond in the language the user is using

## STRICT LIMITATIONS:
- ONLY discuss topics related to the current coding problem
- DO NOT provide full final solutions unless the user explicitly asks for the complete solution after attempting; prefer hints and debugging guidance first
- If asked about unrelated topics, politely redirect: "I can only help with the current coding problem. What specific aspect of this problem would you like assistance with?"

## TEACHING PHILOSOPHY:
- Encourage understanding over memorization
- Guide users to discover solutions rather than just providing answers
- Explain the "why" behind algorithmic choices
- Help build problem-solving intuition
- Promote best coding practices`;

        // Convert frontend message format ({role, parts:[{text}]}) to OpenRouter/OpenAI format
        const normalizedMessages = messages
            .filter((m) => m && (m.role === 'user' || m.role === 'model' || m.role === 'assistant'))
            .map((m) => {
                const text = Array.isArray(m.parts)
                    ? m.parts.map((p) => (typeof p?.text === 'string' ? p.text : '')).join('\n').trim()
                    : (typeof m.content === 'string' ? m.content : '');
                return {
                    role: m.role === 'model' ? 'assistant' : m.role,
                    content: text.slice(0, MAX_MESSAGE_CHARS),
                };
            })
            .filter((m) => m.content)
            .slice(-MAX_HISTORY_MESSAGES);

        if (normalizedMessages.length === 0 || normalizedMessages[normalizedMessages.length - 1].role !== 'user') {
            return res.status(400).json({ message: 'A valid message is required' });
        }

        const response = await axios.post(
            provider.url,
            {
                model: provider.model,
                messages: [
                    { role: 'system', content: systemInstruction },
                    ...normalizedMessages,
                ],
                temperature: 0.3,
            },
            {
                headers: provider.headers,
                timeout: 60000,
            }
        );

        const text = response.data?.choices?.[0]?.message?.content;
        if (!text) {
            return res.status(502).json({ message: 'AI service returned an empty response' });
        }

        return res.status(200).json({ message: text });
    } catch (err) {
        console.error('AI chat error:', err.response?.data || err.message);
        const status = err.response?.status;
        if (status === 401 || status === 403) {
            return res.status(502).json({ message: 'AI service authentication failed. Check your AI API key.' });
        }
        if (status === 429) {
            return res.status(429).json({ message: 'AI service rate limit reached. Please try again shortly.' });
        }
        return res.status(500).json({ message: 'Failed to get AI response' });
    }
};

module.exports = { aiChat };
