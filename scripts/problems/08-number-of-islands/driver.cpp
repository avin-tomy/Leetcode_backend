#include <algorithm>
#include <climits>
#include <cmath>
#include <deque>
#include <iostream>
#include <map>
#include <numeric>
#include <queue>
#include <set>
#include <stack>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <vector>
using namespace std;

// @@USER_CODE@@

int main() {
    int rows, cols;
    cin >> rows >> cols;
    vector<vector<char>> grid(rows);
    for (auto& row : grid) {
        string line;
        cin >> line;
        row.assign(line.begin(), line.end());
    }
    cout << Solution().numIslands(grid) << "\n";
    return 0;
}
