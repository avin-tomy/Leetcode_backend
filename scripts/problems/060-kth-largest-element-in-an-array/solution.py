class Solution:
    def findKthLargest(self, nums: List[int], k: int) -> int:
        # Keep a min-heap of the k largest values seen so far.
        heap = []
        for x in nums:
            heapq.heappush(heap, x)
            if len(heap) > k:
                heapq.heappop(heap)
        return heap[0]
