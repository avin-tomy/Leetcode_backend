class Solution:
    def rob(self, nums: List[int]) -> int:
        # best = max(skip this house, rob it + best up to two houses back)
        skip, take = 0, 0
        for x in nums:
            skip, take = max(skip, take), skip + x
        return max(skip, take)
