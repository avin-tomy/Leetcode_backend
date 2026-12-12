class Solution:
    def minDistance(self, word1: str, word2: str) -> int:
        # dp[i][j] = edits to turn word1[:i] into word2[:j], keeping one row at a time.
        prev = list(range(len(word2) + 1))
        for i, a in enumerate(word1, 1):
            curr = [i]
            for j, b in enumerate(word2, 1):
                curr.append(prev[j - 1] if a == b else 1 + min(prev[j - 1], prev[j], curr[j - 1]))
            prev = curr
        return prev[-1]
