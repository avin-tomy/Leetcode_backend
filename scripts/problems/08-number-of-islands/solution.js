/**
 * grid[r][c] is '1' (land) or '0' (water).
 * Return the number of islands (land connected up, down, left or right).
 * @param {string[][]} grid
 * @return {number}
 */
function numIslands(grid) {
    // Flood-fill each unvisited land cell with an explicit stack (no recursion depth issues).
    const rows = grid.length;
    const cols = rows ? grid[0].length : 0;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let count = 0;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] !== '1') continue;
            count++;
            grid[r][c] = '0';
            const stack = [[r, c]];
            while (stack.length) {
                const [y, x] = stack.pop();
                for (const [dy, dx] of dirs) {
                    const ny = y + dy;
                    const nx = x + dx;
                    if (ny >= 0 && ny < rows && nx >= 0 && nx < cols && grid[ny][nx] === '1') {
                        grid[ny][nx] = '0';
                        stack.push([ny, nx]);
                    }
                }
            }
        }
    }
    return count;
}
