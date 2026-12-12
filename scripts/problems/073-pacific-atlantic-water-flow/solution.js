/**
 * @param {number[][]} heights
 * @return {number[][]}
 */
function pacificAtlantic(heights) {
    const rows = heights.length;
    const cols = heights[0].length;
    const make = () => Array.from({ length: rows }, () => new Array(cols).fill(false));
    const pacific = make();
    const atlantic = make();
    const climb = (r, c, seen) => {
        if (seen[r][c]) return;
        seen[r][c] = true;
        for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
            if (nr >= 0 && nc >= 0 && nr < rows && nc < cols && heights[nr][nc] >= heights[r][c]) climb(nr, nc, seen);
        }
    };
    for (let r = 0; r < rows; r++) { climb(r, 0, pacific); climb(r, cols - 1, atlantic); }
    for (let c = 0; c < cols; c++) { climb(0, c, pacific); climb(rows - 1, c, atlantic); }
    const result = [];
    for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++)
            if (pacific[r][c] && atlantic[r][c]) result.push([r, c]);
    return result;
}
