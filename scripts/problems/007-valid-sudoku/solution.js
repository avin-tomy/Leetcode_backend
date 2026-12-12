/**
 * @param {string[][]} board
 * @return {boolean}
 */
function isValidSudoku(board) {
    const seen = new Set();
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            const v = board[r][c];
            if (v === '.') continue;
            const keys = ['r' + r + v, 'c' + c + v, 'b' + (Math.floor(r / 3) * 3 + Math.floor(c / 3)) + v];
            for (const key of keys) {
                if (seen.has(key)) return false;
                seen.add(key);
            }
        }
    }
    return true;
}
