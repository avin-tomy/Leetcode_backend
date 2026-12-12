/**
 * Return the best profit from one buy followed by one later sell (0 if no profit is possible).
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
