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
    // dp[a] = fewest coins for amount a, built up from 0.
    const INF = amount + 1;
    const dp = new Array(amount + 1).fill(INF);
    dp[0] = 0;
    for (let a = 1; a <= amount; a++) {
        for (const coin of coins) {
            if (coin <= a && dp[a - coin] + 1 < dp[a]) dp[a] = dp[a - coin] + 1;
        }
    }
    return dp[amount] === INF ? -1 : dp[amount];
}

const n = Number(next());
const amount = Number(next());
const coins = [];
for (let i = 0; i < n; i++) coins.push(Number(next()));
console.log(coinChange(coins, amount));
