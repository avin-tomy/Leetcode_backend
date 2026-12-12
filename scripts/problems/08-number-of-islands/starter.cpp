#include <iostream>
#include <stack>
#include <string>
#include <utility>
#include <vector>
using namespace std;

// grid[r][c] is '1' (land) or '0' (water).
// Return the number of islands (groups of land connected up, down, left or right).
int numIslands(vector<string>& grid) {
    // Write your solution here
    return 0;
}

int main() {
    int rows, cols;
    cin >> rows >> cols;
    vector<string> grid(rows);
    for (auto& row : grid) cin >> row;
    cout << numIslands(grid) << "\n";
    return 0;
}
