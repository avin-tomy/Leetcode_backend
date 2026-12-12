/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
function wordBreak(s, wordDict) {
    const words = new Set(wordDict);
    const ok = new Array(s.length + 1).fill(false);
    ok[0] = true;
    for (let i = 1; i <= s.length; i++)
        for (let j = Math.max(0, i - 20); j < i && !ok[i]; j++)
            if (ok[j] && words.has(s.slice(j, i))) ok[i] = true;
    return ok[s.length];
}
