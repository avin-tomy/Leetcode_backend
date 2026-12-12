class Solution:
    def singleNumber(self, nums: List[int]) -> int:
        # x ^ x == 0, so every pair cancels out.
        result = 0
        for x in nums:
            result ^= x
        return result
