// @@USER_CODE@@

(() => {
    const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
    let pos = 0;
    const next = () => data[pos++];
    const rows = Number(next());
    next(); // column count (each row token already has that many characters)
    const grid = [];
    for (let r = 0; r < rows; r++) grid.push(next().split(''));
    console.log(numIslands(grid));
})();
