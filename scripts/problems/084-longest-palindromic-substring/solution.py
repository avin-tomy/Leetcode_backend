class Solution:
    def longestPalindrome(self, s: str) -> str:
        # Expand around every centre (a character, or the gap between two characters).
        best_start, best_len = 0, 1
        def expand(lo, hi):
            nonlocal best_start, best_len
            while lo >= 0 and hi < len(s) and s[lo] == s[hi]:
                lo, hi = lo - 1, hi + 1
            if hi - lo - 1 > best_len:
                best_start, best_len = lo + 1, hi - lo - 1
        for i in range(len(s)):
            expand(i, i)
            expand(i, i + 1)
        return s[best_start:best_start + best_len]
