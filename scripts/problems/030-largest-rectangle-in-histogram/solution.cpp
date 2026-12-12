class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        vector<pair<int, int>> stack;
        int best = 0, n = heights.size();
        for (int i = 0; i <= n; i++) {
            int h = i == n ? 0 : heights[i], start = i;
            while (!stack.empty() && stack.back().second > h) {
                best = max(best, stack.back().second * (i - stack.back().first));
                start = stack.back().first;
                stack.pop_back();
            }
            stack.push_back({start, h});
        }
        return best;
    }
};
