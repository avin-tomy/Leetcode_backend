class Solution:
    def countComponents(self, n: int, edges: List[List[int]]) -> int:
        # Union-find: every successful union merges two components into one.
        parent = list(range(n))
        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x
        components = n
        for a, b in edges:
            ra, rb = find(a), find(b)
            if ra != rb:
                parent[ra] = rb
                components -= 1
        return components
