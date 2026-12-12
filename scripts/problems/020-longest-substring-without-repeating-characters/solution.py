class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        # Keep a window with no repeats; jump its left edge past the previous occurrence.
        last = {}
        left = best = 0
        for right, ch in enumerate(s):
            if ch in last and last[ch] >= left:
                left = last[ch] + 1
            last[ch] = right
            best = max(best, right - left + 1)
        return best
