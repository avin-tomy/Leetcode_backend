class Solution:
    def leastInterval(self, tasks: List[str], n: int) -> int:
        # The most frequent task sets the frame: (max_count - 1) full gaps plus the tasks tied for max.
        counts = Counter(tasks)
        max_count = max(counts.values())
        tied = sum(1 for c in counts.values() if c == max_count)
        return max(len(tasks), (max_count - 1) * (n + 1) + tied)
