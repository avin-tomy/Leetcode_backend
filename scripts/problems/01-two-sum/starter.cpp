#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

// Return {i, j} with i < j and nums[i] + nums[j] == target.
vector<int> twoSum(const vector<long long>& nums, long long target) {
    // Write your solution here
    return {};
}

int main() {
    int n;
    long long target;
    cin >> n >> target;
    vector<long long> nums(n);
    for (auto& x : nums) cin >> x;
    vector<int> ans = twoSum(nums, target);
    for (size_t i = 0; i < ans.size(); i++) cout << (i ? " " : "") << ans[i];
    cout << "\n";
    return 0;
}
