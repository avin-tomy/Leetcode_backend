class Solution {
public:
    // Return the best profit from one buy followed by one later sell (0 if no profit is possible).
    long long maxProfit(vector<long long>& prices) {
        // Track the cheapest price so far; sell today if it beats the best profit.
        long long best = 0, lowest = LLONG_MAX;
        for (long long price : prices) {
            lowest = min(lowest, price);
            best = max(best, price - lowest);
        }
        return best;
    }
};
