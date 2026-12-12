class Solution {
public:
    int countComponents(int n, vector<vector<int>>& edges) {
        vector<int> parent(n);
        iota(parent.begin(), parent.end(), 0);
        function<int(int)> find = [&](int x) { return parent[x] == x ? x : parent[x] = find(parent[x]); };
        int components = n;
        for (const auto& e : edges) {
            int a = find(e[0]), b = find(e[1]);
            if (a != b) { parent[a] = b; components--; }
        }
        return components;
    }
};
