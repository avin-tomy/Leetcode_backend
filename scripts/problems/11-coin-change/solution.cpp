#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

// Return the fewest coins that add up to amount, or -1 if it can't be made.
// You have an unlimited number of each coin.
int coinChange(const vector<int>& coins, int amount) {
    // dp[a] = fewest coins for amount a, built up from 0.
    const int inf = amount + 1;
    vector<int> dp(amount + 1, inf);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int coin : coins) {
            if (coin <= a && dp[a - coin] + 1 < dp[a]) dp[a] = dp[a - coin] + 1;
        }
    }
    return dp[amount] == inf ? -1 : dp[amount];
}

int main() {
    int n, amount;
    cin >> n >> amount;
    vector<int> coins(n);
    for (auto& c : coins) cin >> c;
    cout << coinChange(coins, amount) << "\n";
    return 0;
}
