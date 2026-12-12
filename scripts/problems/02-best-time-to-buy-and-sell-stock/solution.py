class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        # Return the best profit from one buy followed by one later sell (0 if no profit is possible).
        # Track the cheapest price so far; sell today if it beats the best profit.
        best, lowest = 0, float("inf")
        for price in prices:
            lowest = min(lowest, price)
            best = max(best, price - lowest)
        return best
