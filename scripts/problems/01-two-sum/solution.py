class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        # Return the indices [i, j] (i < j) of the two numbers that add up to target.
        # One pass: remember each value's index and look up the complement.
        seen = {}
        for i, num in enumerate(nums):
            need = target - num
            if need in seen:
                return [seen[need], i]
            seen[num] = i
        return []
