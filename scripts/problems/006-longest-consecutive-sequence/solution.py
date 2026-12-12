class Solution:
    def longestConsecutive(self, nums: List[int]) -> int:
        # Only start counting from numbers that begin a run (x - 1 is absent).
        values = set(nums)
        best = 0
        for x in values:
            if x - 1 not in values:
                length = 1
                while x + length in values:
                    length += 1
                best = max(best, length)
        return best
