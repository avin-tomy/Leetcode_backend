#include <iostream>
#include <stack>
#include <string>
#include <utility>
#include <vector>
using namespace std;

// grid[r][c] is '1' (land) or '0' (water).
// Return the number of islands (groups of land connected up, down, left or right).
int numIslands(vector<string>& grid) {
    // Flood-fill each unvisited land cell with an explicit stack (no recursion depth issues).
    int rows = grid.size(), cols = rows ? grid[0].size() : 0, count = 0;
    const int dy[] = {1, -1, 0, 0}, dx[] = {0, 0, 1, -1};
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] != '1') continue;
            count++;
            grid[r][c] = '0';
            stack<pair<int, int>> st;
            st.push({r, c});
            while (!st.empty()) {
                pair<int, int> cell = st.top();
                st.pop();
                for (int k = 0; k < 4; k++) {
                    int ny = cell.first + dy[k], nx = cell.second + dx[k];
                    if (ny >= 0 && ny < rows && nx >= 0 && nx < cols && grid[ny][nx] == '1') {
                        grid[ny][nx] = '0';
                        st.push({ny, nx});
                    }
                }
            }
        }
    }
    return count;
}

int main() {
    int rows, cols;
    cin >> rows >> cols;
    vector<string> grid(rows);
    for (auto& row : grid) cin >> row;
    cout << numIslands(grid) << "\n";
    return 0;
}
