#include <iostream>
#include <queue>
#include <vector>
using namespace std;

// prerequisites[i] = {a, b}: course b must be taken before course a.
// Return true if every course can be completed.
bool canFinish(int numCourses, const vector<vector<int>>& prerequisites) {
    // Write your solution here
    return false;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> prerequisites(m, vector<int>(2));
    for (auto& p : prerequisites) cin >> p[0] >> p[1];
    cout << (canFinish(n, prerequisites) ? "true" : "false") << "\n";
    return 0;
}
