class Solution:
    def merge(self, intervals: List[List[int]]) -> List[List[int]]:
        # Merge all overlapping intervals and return them sorted by start.
        # Each interval is [start, end].
        # Sort by start, then extend the last merged interval whenever the next one overlaps it.
        intervals.sort(key=lambda iv: iv[0])
        merged = []
        for start, end in intervals:
            if merged and start <= merged[-1][1]:
                merged[-1][1] = max(merged[-1][1], end)
            else:
                merged.append([start, end])
        return merged
