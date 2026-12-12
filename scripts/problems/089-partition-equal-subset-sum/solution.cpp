class Solution {
public:
    bool canPartition(vector<int>& nums) {
        int total = accumulate(nums.begin(), nums.end(), 0);
        if (total % 2 != 0) return false;
        int target = total / 2;
        vector<bool> reachable(target + 1, false);
        reachable[0] = true;
        for (int x : nums)
            for (int s = target; s >= x; s--) reachable[s] = reachable[s] || reachable[s - x];
        return reachable[target];
    }
};
