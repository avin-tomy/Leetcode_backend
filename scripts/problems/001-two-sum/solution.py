class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        # One pass: remember each value's index and look up the complement.
        seen = {}
        for i, num in enumerate(nums):
            if target - num in seen:
                return [seen[target - num], i]
            seen[num] = i
        return []
