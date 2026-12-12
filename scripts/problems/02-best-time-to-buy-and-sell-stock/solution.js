const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

/**
 * Return the best profit from one buy followed by one later sell (0 if none).
 * @param {number[]} prices
 * @return {number}
 */
function maxProfit(prices) {
    // Track the cheapest price so far; sell today if it beats the best profit.
    let best = 0;
    let lowest = Infinity;
    for (const price of prices) {
        lowest = Math.min(lowest, price);
        best = Math.max(best, price - lowest);
    }
    return best;
}

const n = Number(next());
const prices = [];
for (let i = 0; i < n; i++) prices.push(Number(next()));
console.log(maxProfit(prices));
