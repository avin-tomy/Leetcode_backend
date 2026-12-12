class Solution:
    def trap(self, height: List[int]) -> int:
        # Each bar has width 1 and height height[i].
        # Return the total units of water trapped after it rains.
        # Two pointers: the lower side is bounded by its own running max, so settle it and move inward.
        left, right = 0, len(height) - 1
        left_max = right_max = water = 0
        while left < right:
            if height[left] < height[right]:
                left_max = max(left_max, height[left])
                water += left_max - height[left]
                left += 1
            else:
                right_max = max(right_max, height[right])
                water += right_max - height[right]
                right -= 1
        return water
