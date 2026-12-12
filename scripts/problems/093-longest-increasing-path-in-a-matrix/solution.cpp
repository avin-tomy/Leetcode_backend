class Solution {
public:
    int dfs(const vector<vector<int>>& m, int r, int c, vector<vector<int>>& memo) {
        if (memo[r][c]) return memo[r][c];
        int best = 1;
        const int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
        for (int d = 0; d < 4; d++) {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr >= 0 && nc >= 0 && nr < (int) m.size() && nc < (int) m[0].size() && m[nr][nc] > m[r][c])
                best = max(best, 1 + dfs(m, nr, nc, memo));
        }
        return memo[r][c] = best;
    }

    int longestIncreasingPath(vector<vector<int>>& matrix) {
        int best = 0;
        vector<vector<int>> memo(matrix.size(), vector<int>(matrix[0].size(), 0));
        for (int r = 0; r < (int) matrix.size(); r++)
            for (int c = 0; c < (int) matrix[0].size(); c++) best = max(best, dfs(matrix, r, c, memo));
        return best;
    }
};
