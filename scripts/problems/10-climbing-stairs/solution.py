class Solution:
    def climbStairs(self, n: int) -> int:
        # You can climb 1 or 2 steps at a time.
        # Return the number of distinct ways to reach step n.
        # ways(i) = ways(i - 1) + ways(i - 2): the last move was either 1 step or 2 steps.
        prev, curr = 1, 1
        for _ in range(n - 1):
            prev, curr = curr, prev + curr
        return curr
