class Solution {
public:
    void place(int n, int r, vector<string>& board, vector<bool>& cols, vector<bool>& diag, vector<bool>& anti, vector<vector<string>>& result) {
        if (r == n) {
            result.push_back(board);
            return;
        }
        for (int c = 0; c < n; c++) {
            if (cols[c] || diag[r - c + n] || anti[r + c]) continue;
            cols[c] = diag[r - c + n] = anti[r + c] = true;
            board[r][c] = 'Q';
            place(n, r + 1, board, cols, diag, anti, result);
            board[r][c] = '.';
            cols[c] = diag[r - c + n] = anti[r + c] = false;
        }
    }

    vector<vector<string>> solveNQueens(int n) {
        vector<vector<string>> result;
        vector<string> board(n, string(n, '.'));
        vector<bool> cols(n), diag(2 * n), anti(2 * n);
        place(n, 0, board, cols, diag, anti, result);
        return result;
    }
};
