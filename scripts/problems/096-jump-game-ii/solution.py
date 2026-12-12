class Solution:
    def jump(self, nums: List[int]) -> int:
        # BFS by levels: each jump extends the window of reachable indices.
        jumps = window_end = furthest = 0
        for i in range(len(nums) - 1):
            furthest = max(furthest, i + nums[i])
            if i == window_end:
                jumps += 1
                window_end = furthest
        return jumps
