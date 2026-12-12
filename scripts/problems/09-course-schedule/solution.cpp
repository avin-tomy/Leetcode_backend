#include <iostream>
#include <queue>
#include <vector>
using namespace std;

// prerequisites[i] = {a, b}: course b must be taken before course a.
// Return true if every course can be completed.
bool canFinish(int numCourses, const vector<vector<int>>& prerequisites) {
    // Kahn's algorithm: repeatedly take courses with no remaining prerequisites.
    // If a cycle exists, some courses never reach zero and can't all be taken.
    vector<vector<int>> graph(numCourses);
    vector<int> indegree(numCourses, 0);
    for (const auto& p : prerequisites) {
        graph[p[1]].push_back(p[0]);
        indegree[p[0]]++;
    }
    queue<int> q;
    for (int i = 0; i < numCourses; i++) if (indegree[i] == 0) q.push(i);
    int taken = 0;
    while (!q.empty()) {
        int node = q.front();
        q.pop();
        taken++;
        for (int nxt : graph[node]) {
            if (--indegree[nxt] == 0) q.push(nxt);
        }
    }
    return taken == numCourses;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> prerequisites(m, vector<int>(2));
    for (auto& p : prerequisites) cin >> p[0] >> p[1];
    cout << (canFinish(n, prerequisites) ? "true" : "false") << "\n";
    return 0;
}
