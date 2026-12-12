class Solution {
public:
    // Return the fewest coins that add up to amount, or -1 if it can't be made.
    // You have an unlimited number of each coin.
    int coinChange(vector<int>& coins, int amount) {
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
};
