class Solution {
public:
    void climb(const vector<vector<int>>& h, int r, int c, vector<vector<bool>>& seen) {
        if (seen[r][c]) return;
        seen[r][c] = true;
        const int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
        for (int d = 0; d < 4; d++) {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr >= 0 && nc >= 0 && nr < (int) h.size() && nc < (int) h[0].size() && h[nr][nc] >= h[r][c]) climb(h, nr, nc, seen);
        }
    }

    vector<vector<int>> pacificAtlantic(vector<vector<int>>& heights) {
        int rows = heights.size(), cols = heights[0].size();
        vector<vector<bool>> pacific(rows, vector<bool>(cols)), atlantic(rows, vector<bool>(cols));
        for (int r = 0; r < rows; r++) { climb(heights, r, 0, pacific); climb(heights, r, cols - 1, atlantic); }
        for (int c = 0; c < cols; c++) { climb(heights, 0, c, pacific); climb(heights, rows - 1, c, atlantic); }
        vector<vector<int>> result;
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++)
                if (pacific[r][c] && atlantic[r][c]) result.push_back({r, c});
        return result;
    }
};
