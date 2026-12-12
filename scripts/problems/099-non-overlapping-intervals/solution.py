class Solution:
    def eraseOverlapIntervals(self, intervals: List[List[int]]) -> int:
        # Greedy: keep the interval that ends earliest, drop anything that overlaps it.
        intervals.sort(key=lambda iv: iv[1])
        removed, end = 0, float('-inf')
        for start, finish in intervals:
            if start >= end:
                end = finish
            else:
                removed += 1
        return removed
