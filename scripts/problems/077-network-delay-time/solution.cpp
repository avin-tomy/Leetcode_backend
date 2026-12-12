class Solution {
public:
    int networkDelayTime(vector<vector<int>>& times, int n, int k) {
        vector<vector<pair<int, int>>> graph(n + 1);
        for (const auto& t : times) graph[t[0]].push_back({t[1], t[2]});
        vector<int> dist(n + 1, INT_MAX);
        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;
        heap.push({0, k});
        while (!heap.empty()) {
            pair<int, int> top = heap.top();
            heap.pop();
            if (dist[top.second] != INT_MAX) continue;
            dist[top.second] = top.first;
            for (const auto& edge : graph[top.second])
                if (dist[edge.first] == INT_MAX) heap.push({top.first + edge.second, edge.first});
        }
        int best = 0;
        for (int i = 1; i <= n; i++) {
            if (dist[i] == INT_MAX) return -1;
            best = max(best, dist[i]);
        }
        return best;
    }
};
