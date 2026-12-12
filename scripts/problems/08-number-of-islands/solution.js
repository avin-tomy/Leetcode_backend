const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

/**
 * grid is an array of rows; each row is an array of '1' (land) and '0' (water) characters.
 * Return the number of islands (groups of land connected up, down, left or right).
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

const rows = Number(next());
next(); // column count (each row token already has that many characters)
const grid = [];
for (let r = 0; r < rows; r++) grid.push(next().split(''));
console.log(numIslands(grid));
