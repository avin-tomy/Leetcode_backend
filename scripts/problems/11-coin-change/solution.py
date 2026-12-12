class Solution:
    def coinChange(self, coins: List[int], amount: int) -> int:
        # Return the fewest coins that add up to amount, or -1 if it can't be made.
        # You have an unlimited number of each coin.
        # dp[a] = fewest coins for amount a, built up from 0.
        INF = amount + 1
        dp = [0] + [INF] * amount
        for a in range(1, amount + 1):
            for coin in coins:
                if coin <= a and dp[a - coin] + 1 < dp[a]:
                    dp[a] = dp[a - coin] + 1
        return dp[amount] if dp[amount] != INF else -1
