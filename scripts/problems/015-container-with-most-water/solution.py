class Solution:
    def maxArea(self, height: List[int]) -> int:
        # Always move the shorter line inward: it limits every container that uses it.
        left, right, best = 0, len(height) - 1, 0
        while left < right:
            best = max(best, min(height[left], height[right]) * (right - left))
            if height[left] < height[right]:
                left += 1
            else:
                right -= 1
        return best
