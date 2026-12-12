class Solution {
    private int dfs(int[][] m, int r, int c, int[][] memo) {
        if (memo[r][c] != 0) return memo[r][c];
        int best = 1;
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        for (int[] d : dirs) {
            int nr = r + d[0], nc = c + d[1];
            if (nr >= 0 && nc >= 0 && nr < m.length && nc < m[0].length && m[nr][nc] > m[r][c])
                best = Math.max(best, 1 + dfs(m, nr, nc, memo));
        }
        return memo[r][c] = best;
    }

    public int longestIncreasingPath(int[][] matrix) {
        int best = 0;
        int[][] memo = new int[matrix.length][matrix[0].length];
        for (int r = 0; r < matrix.length; r++)
            for (int c = 0; c < matrix[0].length; c++) best = Math.max(best, dfs(matrix, r, c, memo));
        return best;
    }
}
