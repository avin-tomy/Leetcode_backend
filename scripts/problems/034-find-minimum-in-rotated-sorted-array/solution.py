class Solution:
    def findMin(self, nums: List[int]) -> int:
        # If the middle is bigger than the right end, the minimum is to the right of mid.
        lo, hi = 0, len(nums) - 1
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] > nums[hi]:
                lo = mid + 1
            else:
                hi = mid
        return nums[lo]
