class Solution:
    def largestRectangleArea(self, heights: List[int]) -> int:
        # Monotonic stack of increasing heights; a bar's rectangle ends when a shorter bar appears.
        stack, best = [], 0
        for i, h in enumerate(heights + [0]):
            start = i
            while stack and stack[-1][1] > h:
                index, height = stack.pop()
                best = max(best, height * (i - index))
                start = index
            stack.append((start, h))
        return best
