class Solution {
public:
    int line(const vector<int>& nums, int from, int to) {
        int skip = 0, take = 0;
        for (int i = from; i <= to; i++) {
            int newTake = skip + nums[i];
            skip = max(skip, take);
            take = newTake;
        }
        return max(skip, take);
    }

    int rob(vector<int>& nums) {
        if (nums.size() == 1) return nums[0];
        return max(line(nums, 1, nums.size() - 1), line(nums, 0, nums.size() - 2));
    }
};
