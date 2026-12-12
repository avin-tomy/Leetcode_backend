class Solution:
    def rob(self, nums: List[int]) -> int:
        # Either skip the first house or skip the last one, then solve the straight-line version.
        if len(nums) == 1:
            return nums[0]
        return max(self.line(nums[1:]), self.line(nums[:-1]))

    def line(self, houses):
        skip = take = 0
        for x in houses:
            skip, take = max(skip, take), skip + x
        return max(skip, take)
