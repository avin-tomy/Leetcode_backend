// Single source of truth for the languages users can submit in.
// IDs are Judge0 CE language ids (https://ce.judge0.com/languages).
const JUDGE0_LANGUAGE_IDS = {
    cpp: 54,        // C++ (GCC 9.2.0)
    java: 62,       // Java (OpenJDK 13.0.1); code must use `public class Main`
    javascript: 63, // JavaScript (Node.js 12.14.0)
    python: 71,     // Python (3.8.1)
};

const SUPPORTED_LANGUAGES = Object.keys(JUDGE0_LANGUAGE_IDS);

// File name Judge0 saves each language's source as; compiler errors and stack traces refer to it.
const JUDGE0_SOURCE_FILES = {
    cpp: 'main.cpp',
    java: 'Main.java',
    javascript: 'script.js',
    python: 'script.py',
};

// Accepted spellings that map onto a supported language.
const LANGUAGE_ALIASES = { 'c++': 'cpp', js: 'javascript', py: 'python', python3: 'python' };

module.exports = { JUDGE0_LANGUAGE_IDS, JUDGE0_SOURCE_FILES, SUPPORTED_LANGUAGES, LANGUAGE_ALIASES };
