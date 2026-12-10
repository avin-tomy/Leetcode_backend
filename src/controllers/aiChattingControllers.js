const axios = require('axios');

const aiChat = async (req, res) => {
    try {
        const { messages, title, description, visibleTestCases, initialCode, code, language } = req.body;

        if (!Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({ message: 'messages are required' });
        }

        const apiKey = process.env.OPENROUTER_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ message: 'OPENROUTER_API_KEY is not configured' });
        }

        const model = process.env.OPENROUTER_MODEL || 'openai/gpt-4o-mini';
        const siteUrl = process.env.OPENROUTER_SITE_URL || 'http://localhost:5173';
        const appName = process.env.OPENROUTER_APP_NAME || 'CodeLab';

        const systemInstruction = `You are a Data Structures and Algorithms tutor helping users solve coding problems.

## CURRENT CODING PROBLEM CONTEXT:
[PROBLEM_TITLE]: ${title || 'N/A'}
[PROBLEM_DESCRIPTION]: ${description || 'N/A'}
[EXAMPLES]: ${JSON.stringify(visibleTestCases || [])}
[STARTER_CODE]: ${JSON.stringify(initialCode || [])}
[USER_LANGUAGE]: ${language || 'N/A'}
[USER_CURRENT_CODE]: ${code || 'Not provided'}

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
                    content: text,
                };
            })
            .filter((m) => m.content);

        if (normalizedMessages.length === 0) {
            return res.status(400).json({ message: 'A valid message is required' });
        }

        const response = await axios.post(
            'https://openrouter.ai/api/v1/chat/completions',
            {
                model,
                messages: [
                    { role: 'system', content: systemInstruction },
                    ...normalizedMessages,
                ],
                temperature: 0.3,
            },
            {
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                    'HTTP-Referer': siteUrl,
                    'X-Title': appName,
                },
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
            return res.status(502).json({ message: 'AI service authentication failed. Check OPENROUTER_API_KEY.' });
        }
        if (status === 429) {
            return res.status(429).json({ message: 'AI service rate limit reached. Please try again shortly.' });
        }
        return res.status(500).json({ message: 'Failed to get AI response' });
    }
};

module.exports = { aiChat };
