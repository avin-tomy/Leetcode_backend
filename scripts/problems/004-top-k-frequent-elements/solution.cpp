class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        unordered_map<int, int> count;
        for (int num : nums) count[num]++;
        vector<vector<int>> buckets(nums.size() + 1);
        for (auto& entry : count) buckets[entry.second].push_back(entry.first);
        vector<int> result;
        for (int freq = nums.size(); freq > 0 && (int) result.size() < k; freq--) {
            for (int num : buckets[freq]) {
                if ((int) result.size() < k) result.push_back(num);
            }
        }
        return result;
    }
};
