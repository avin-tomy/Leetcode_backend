#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

// Return the fewest coins that add up to amount, or -1 if it can't be made.
// You have an unlimited number of each coin.
int coinChange(const vector<int>& coins, int amount) {
    // Write your solution here
    return -1;
}

int main() {
    int n, amount;
    cin >> n >> amount;
    vector<int> coins(n);
    for (auto& c : coins) cin >> c;
    cout << coinChange(coins, amount) << "\n";
    return 0;
}
