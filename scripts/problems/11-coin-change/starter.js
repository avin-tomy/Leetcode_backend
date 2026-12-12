const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

/**
 * Return the fewest coins that add up to amount, or -1 if it can't be made.
 * You have an unlimited number of each coin.
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
function coinChange(coins, amount) {
    // Write your solution here
    return -1;
}

const n = Number(next());
const amount = Number(next());
const coins = [];
for (let i = 0; i < n; i++) coins.push(Number(next()));
console.log(coinChange(coins, amount));
