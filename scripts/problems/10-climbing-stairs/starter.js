const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

/**
 * You can climb 1 or 2 steps at a time. Return the number of distinct ways to reach step n.
 * @param {number} n
 * @return {number}
 */
function climbStairs(n) {
    // Write your solution here
    return 0;
}

console.log(climbStairs(Number(next())));
