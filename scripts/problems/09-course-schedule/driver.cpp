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
    int n, m;
    cin >> n >> m;
    vector<vector<int>> prerequisites(m, vector<int>(2));
    for (auto& p : prerequisites) cin >> p[0] >> p[1];
    cout << (Solution().canFinish(n, prerequisites) ? "true" : "false") << "\n";
    return 0;
}
