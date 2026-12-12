// LeetCode-style hidden driver code.
//
// A problem can store, per language, a hidden "driver": the imports, helper classes (e.g. ListNode)
// and main() that read stdin, call the user's Solution and print the answer. The driver contains a
// line with USER_CODE_MARKER; at run time that whole line is replaced by the code the user wrote.
// Languages without a driver run the user's code as a complete program (the original behaviour).
const { JUDGE0_SOURCE_FILES } = require('../config/languages');

const USER_CODE_MARKER = '@@USER_CODE@@';

const countMarkers = (driver) => driver.split('\n').filter((line) => line.includes(USER_CODE_MARKER)).length;

// Returns an error message if any driver is malformed, otherwise null.
const validateDrivers = (driverCode = []) => {
    const seen = new Set();
    for (const { language, code } of driverCode) {
        if (seen.has(language)) return `Driver code for ${language} is listed more than once`;
        seen.add(language);
        const markers = countMarkers(code || '');
        if (markers !== 1) {
            return `Driver code for ${language} must contain exactly one ${USER_CODE_MARKER} line (found ${markers})`;
        }
    }
    return null;
};

// Combines the user's code with the problem's driver for that language.
// `userStartLine` (1-based) and `userLineCount` let error messages be mapped back to the user's code.
const assembleSource = (driverCode, language, userCode) => {
    const driver = (driverCode || []).find((d) => d.language === language)?.code;
    if (!driver) return { source: userCode, userStartLine: 1, userLineCount: Infinity };
    const lines = driver.split('\n');
    const markerIndex = lines.findIndex((line) => line.includes(USER_CODE_MARKER));
    if (markerIndex === -1) return { source: userCode, userStartLine: 1, userLineCount: Infinity };
    const source = [...lines.slice(0, markerIndex), userCode, ...lines.slice(markerIndex + 1)].join('\n');
    return { source, userStartLine: markerIndex + 1, userLineCount: userCode.split('\n').length };
};

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Rewrites "main.cpp:57:9" / "Main.java:57" / 'script.py", line 57' / "script.js:57" so the line number
// matches what the user sees in the editor. Lines inside the hidden driver are shown as "hidden".
const remapLineNumbers = (text, language, { userStartLine, userLineCount }) => {
    if (!text || userLineCount === Infinity) return text;
    const file = JUDGE0_SOURCE_FILES[language];
    if (!file) return text;
    const pattern = new RegExp(`(${escapeRegExp(file)}(?::|", line ))(\\d+)`, 'g');
    const remapped = text.replace(pattern, (match, prefix, line) => {
        const userLine = Number(line) - userStartLine + 1;
        return `${prefix}${userLine >= 1 && userLine <= userLineCount ? userLine : 'hidden'}`;
    });
    // Python tracebacks also print the source line of every frame; drop the driver's frames
    // entirely so its code isn't shown, leaving only the frames from the user's own code.
    if (language === 'python') {
        return remapped.replace(/^ {2}File "[^"\n]*", line hidden, in [^\n]*\n(?: {4}[^\n]*\n)?/gm, '');
    }
    return remapped;
};

// Applies remapLineNumbers to every text field Judge0 returns for a submission.
const remapResult = (result, language, assembled) => ({
    ...result,
    compile_output: remapLineNumbers(result.compile_output, language, assembled),
    stderr: remapLineNumbers(result.stderr, language, assembled),
    message: remapLineNumbers(result.message, language, assembled),
});

module.exports = { USER_CODE_MARKER, validateDrivers, assembleSource, remapLineNumbers, remapResult };
