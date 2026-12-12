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
    vector<int> height(n);
    for (auto& h : height) cin >> h;
    cout << Solution().trap(height) << "\n";
    return 0;
}
