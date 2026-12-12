const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

/**
 * height[i] is the height of bar i (width 1). Return the total units of trapped water.
 * @param {number[]} height
 * @return {number}
 */
function trap(height) {
    // Two pointers: the lower side is bounded by its own running max, so settle it and move inward.
    let left = 0;
    let right = height.length - 1;
    let leftMax = 0;
    let rightMax = 0;
    let water = 0;
    while (left < right) {
        if (height[left] < height[right]) {
            leftMax = Math.max(leftMax, height[left]);
            water += leftMax - height[left];
            left++;
        } else {
            rightMax = Math.max(rightMax, height[right]);
            water += rightMax - height[right];
            right--;
        }
    }
    return water;
}

const n = Number(next());
const height = [];
for (let i = 0; i < n; i++) height.push(Number(next()));
console.log(trap(height));
