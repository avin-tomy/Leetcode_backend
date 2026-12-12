class Solution:
    def findCheapestPrice(self, n: int, flights: List[List[int]], src: int, dst: int, k: int) -> int:
        # Bellman-Ford limited to k + 1 rounds (one round per flight taken).
        INF = float('inf')
        cost = [INF] * n
        cost[src] = 0
        for _ in range(k + 1):
            nxt = cost[:]
            for a, b, price in flights:
                if cost[a] + price < nxt[b]:
                    nxt[b] = cost[a] + price
            cost = nxt
        return -1 if cost[dst] == INF else cost[dst]
