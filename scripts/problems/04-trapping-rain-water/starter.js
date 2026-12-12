const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

/**
 * height[i] is the height of bar i (width 1). Return the total units of trapped water.
 * @param {number[]} height
 * @return {number}
 */
function trap(height) {
    // Write your solution here
    return 0;
}

const n = Number(next());
const height = [];
for (let i = 0; i < n; i++) height.push(Number(next()));
console.log(trap(height));
