const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

/**
 * Return the minimum number of single-character inserts, deletes or replacements
 * needed to turn word1 into word2.
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
function minDistance(word1, word2) {
    // dp[i][j] = edits to turn the first i chars of word1 into the first j chars of word2.
    // Keep only the previous row to use O(word2.length) memory.
    const m = word1.length;
    const n = word2.length;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
        const curr = new Array(n + 1).fill(0);
        curr[0] = i;
        for (let j = 1; j <= n; j++) {
            if (word1[i - 1] === word2[j - 1]) curr[j] = prev[j - 1];
            else curr[j] = 1 + Math.min(prev[j - 1], prev[j], curr[j - 1]);
        }
        prev = curr;
    }
    return prev[n];
}

const word1 = next();
const word2 = next();
console.log(minDistance(word1, word2));
