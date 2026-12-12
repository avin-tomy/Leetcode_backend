class Solution {
public:
    // Return the indices [i, j] (i < j) of the two numbers that add up to target.
    vector<int> twoSum(vector<long long>& nums, long long target) {
        // One pass: remember each value's index and look up the complement.
        unordered_map<long long, int> seen;
        for (int i = 0; i < (int)nums.size(); i++) {
            auto it = seen.find(target - nums[i]);
            if (it != seen.end()) return {it->second, i};
            seen[nums[i]] = i;
        }
        return {};
    }
};
