class Solution:
    def minEatingSpeed(self, piles: List[int], h: int) -> int:
        # Binary search on the answer: the hours needed only decrease as k grows.
        lo, hi = 1, max(piles)
        while lo < hi:
            k = (lo + hi) // 2
            hours = sum((p + k - 1) // k for p in piles)
            if hours <= h:
                hi = k
            else:
                lo = k + 1
        return lo
