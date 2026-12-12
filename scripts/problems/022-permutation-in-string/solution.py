class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:
        # Slide a window of len(s1) over s2 and compare letter counts.
        if len(s1) > len(s2):
            return False
        need, window = [0] * 26, [0] * 26
        for a, b in zip(s1, s2):
            need[ord(a) - 97] += 1
            window[ord(b) - 97] += 1
        if need == window:
            return True
        for i in range(len(s1), len(s2)):
            window[ord(s2[i]) - 97] += 1
            window[ord(s2[i - len(s1)]) - 97] -= 1
            if need == window:
                return True
        return False
