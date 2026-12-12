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
    vector<long long> prices(n);
    for (auto& x : prices) cin >> x;
    cout << Solution().maxProfit(prices) << "\n";
    return 0;
}
