#include <algorithm>
#include <climits>
#include <iostream>
#include <vector>
using namespace std;

// Return the best profit from one buy followed by one later sell (0 if none).
long long maxProfit(const vector<long long>& prices) {
    // Track the cheapest price so far; sell today if it beats the best profit.
    long long best = 0, lowest = LLONG_MAX;
    for (long long price : prices) {
        lowest = min(lowest, price);
        best = max(best, price - lowest);
    }
    return best;
}

int main() {
    int n;
    cin >> n;
    vector<long long> prices(n);
    for (auto& x : prices) cin >> x;
    cout << maxProfit(prices) << "\n";
    return 0;
}
