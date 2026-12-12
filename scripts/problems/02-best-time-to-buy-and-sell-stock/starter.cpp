#include <algorithm>
#include <climits>
#include <iostream>
#include <vector>
using namespace std;

// Return the best profit from one buy followed by one later sell (0 if none).
long long maxProfit(const vector<long long>& prices) {
    // Write your solution here
    return 0;
}

int main() {
    int n;
    cin >> n;
    vector<long long> prices(n);
    for (auto& x : prices) cin >> x;
    cout << maxProfit(prices) << "\n";
    return 0;
}
