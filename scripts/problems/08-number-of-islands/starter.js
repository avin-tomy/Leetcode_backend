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
    // Write your solution here
    return 0;
}

const rows = Number(next());
next(); // column count (each row token already has that many characters)
const grid = [];
for (let r = 0; r < rows; r++) grid.push(next().split(''));
console.log(numIslands(grid));
