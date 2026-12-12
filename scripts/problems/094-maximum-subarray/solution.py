class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        # Kadane: drop the running sum whenever it would only drag the next element down.
        best = current = nums[0]
        for x in nums[1:]:
            current = max(x, current + x)
            best = max(best, current)
        return best
