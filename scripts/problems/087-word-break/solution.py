class Solution:
    def wordBreak(self, s: str, wordDict: List[str]) -> bool:
        # ok[i] is True when the prefix s[:i] can be segmented.
        words = set(wordDict)
        ok = [True] + [False] * len(s)
        for i in range(1, len(s) + 1):
            for j in range(max(0, i - 20), i):
                if ok[j] and s[j:i] in words:
                    ok[i] = True
                    break
        return ok[len(s)]
