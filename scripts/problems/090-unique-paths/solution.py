class Solution:
    def uniquePaths(self, m: int, n: int) -> int:
        # paths(r, c) = paths(r - 1, c) + paths(r, c - 1), one row at a time.
        row = [1] * n
        for _ in range(1, m):
            for c in range(1, n):
                row[c] += row[c - 1]
        return row[-1]
