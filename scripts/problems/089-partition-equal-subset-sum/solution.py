class Solution:
    def canPartition(self, nums: List[int]) -> bool:
        # 0/1 knapsack: can some subset reach exactly half of the total?
        total = sum(nums)
        if total % 2:
            return False
        target = total // 2
        reachable = [True] + [False] * target
        for x in nums:
            for s in range(target, x - 1, -1):
                reachable[s] = reachable[s] or reachable[s - x]
        return reachable[target]
