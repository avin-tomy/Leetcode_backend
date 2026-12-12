const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

/**
 * You can climb 1 or 2 steps at a time. Return the number of distinct ways to reach step n.
 * @param {number} n
 * @return {number}
 */
function climbStairs(n) {
    // ways(i) = ways(i - 1) + ways(i - 2): the last move was either 1 step or 2 steps.
    let prev = 1;
    let curr = 1;
    for (let i = 1; i < n; i++) {
        const nextWays = prev + curr;
        prev = curr;
        curr = nextWays;
    }
    return curr;
}

console.log(climbStairs(Number(next())));
