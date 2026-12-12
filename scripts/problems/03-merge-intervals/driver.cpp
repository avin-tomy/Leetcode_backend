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
    cin >> n;
    vector<vector<int>> intervals(n, vector<int>(2));
    for (auto& iv : intervals) cin >> iv[0] >> iv[1];
    for (const auto& iv : Solution().merge(intervals)) cout << iv[0] << " " << iv[1] << "\n";
    return 0;
}
