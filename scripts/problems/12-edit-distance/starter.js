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
    // Write your solution here
    return 0;
}

const word1 = next();
const word2 = next();
console.log(minDistance(word1, word2));
