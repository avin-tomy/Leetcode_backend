/**
 * @param {number} n
 * @return {string[][]}
 */
function solveNQueens(n) {
    const result = [];
    const queens = [];
    const cols = new Set();
    const diag = new Set();
    const anti = new Set();
    const place = (r) => {
        if (r === n) {
            result.push(queens.map((c) => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1)));
            return;
        }
        for (let c = 0; c < n; c++) {
            if (cols.has(c) || diag.has(r - c) || anti.has(r + c)) continue;
            cols.add(c); diag.add(r - c); anti.add(r + c); queens.push(c);
            place(r + 1);
            cols.delete(c); diag.delete(r - c); anti.delete(r + c); queens.pop();
        }
    };
    place(0);
    return result;
}
