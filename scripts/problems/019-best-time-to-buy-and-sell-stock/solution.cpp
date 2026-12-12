class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int best = 0, lowest = INT_MAX;
        for (int price : prices) {
            lowest = min(lowest, price);
            best = max(best, price - lowest);
        }
        return best;
    }
};
