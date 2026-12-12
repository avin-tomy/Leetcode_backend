class Solution {
    // Return the fewest coins that add up to amount, or -1 if it can't be made.
    // You have an unlimited number of each coin.
    public int coinChange(int[] coins, int amount) {
        // dp[a] = fewest coins for amount a, built up from 0.
        int inf = amount + 1;
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, inf);
        dp[0] = 0;
        for (int a = 1; a <= amount; a++) {
            for (int coin : coins) {
                if (coin <= a && dp[a - coin] + 1 < dp[a]) dp[a] = dp[a - coin] + 1;
            }
        }
        return dp[amount] == inf ? -1 : dp[amount];
    }
}
