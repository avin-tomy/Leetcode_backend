class Solution {
    // Return the best profit from one buy followed by one later sell (0 if no profit is possible).
    public long maxProfit(long[] prices) {
        // Track the cheapest price so far; sell today if it beats the best profit.
        long best = 0, lowest = Long.MAX_VALUE;
        for (long price : prices) {
            lowest = Math.min(lowest, price);
            best = Math.max(best, price - lowest);
        }
        return best;
    }
}
