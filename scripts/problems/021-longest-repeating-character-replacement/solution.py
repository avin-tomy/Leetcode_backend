class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        # A window is valid while (window length - count of its most common letter) <= k.
        count = [0] * 26
        left = best_freq = best = 0
        for right, ch in enumerate(s):
            count[ord(ch) - 65] += 1
            best_freq = max(best_freq, count[ord(ch) - 65])
            while right - left + 1 - best_freq > k:
                count[ord(s[left]) - 65] -= 1
                left += 1
            best = max(best, right - left + 1)
        return best
