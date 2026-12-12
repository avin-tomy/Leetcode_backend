class Solution {
    private void place(int n, int r, int[] queens, boolean[] cols, boolean[] diag, boolean[] anti, List<List<String>> result) {
        if (r == n) {
            List<String> board = new ArrayList<>();
            for (int c : queens) {
                char[] row = new char[n];
                Arrays.fill(row, '.');
                row[c] = 'Q';
                board.add(new String(row));
            }
            result.add(board);
            return;
        }
        for (int c = 0; c < n; c++) {
            if (cols[c] || diag[r - c + n] || anti[r + c]) continue;
            cols[c] = diag[r - c + n] = anti[r + c] = true;
            queens[r] = c;
            place(n, r + 1, queens, cols, diag, anti, result);
            cols[c] = diag[r - c + n] = anti[r + c] = false;
        }
    }

    public List<List<String>> solveNQueens(int n) {
        List<List<String>> result = new ArrayList<>();
        place(n, 0, new int[n], new boolean[n], new boolean[2 * n], new boolean[2 * n], result);
        return result;
    }
}
