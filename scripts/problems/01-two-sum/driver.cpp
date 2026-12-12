#include <algorithm>
#include <climits>
#include <cmath>
#include <deque>
#include <iostream>
#include <map>
#include <numeric>
#include <queue>
#include <set>
#include <stack>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <vector>
using namespace std;

// @@USER_CODE@@

int main() {
    int n;
    long long target;
    cin >> n >> target;
    vector<long long> nums(n);
    for (auto& x : nums) cin >> x;
    vector<int> ans = Solution().twoSum(nums, target);
    for (size_t i = 0; i < ans.size(); i++) cout << (i ? " " : "") << ans[i];
    cout << "\n";
    return 0;
}
