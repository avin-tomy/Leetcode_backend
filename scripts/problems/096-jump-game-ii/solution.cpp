class Solution {
public:
    int jump(vector<int>& nums) {
        int jumps = 0, windowEnd = 0, furthest = 0;
        for (int i = 0; i + 1 < (int) nums.size(); i++) {
            furthest = max(furthest, i + nums[i]);
            if (i == windowEnd) { jumps++; windowEnd = furthest; }
        }
        return jumps;
    }
};
