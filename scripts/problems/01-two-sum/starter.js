const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

/**
 * Return [i, j] with i < j and nums[i] + nums[j] === target.
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
    // Write your solution here
    return [];
}

const n = Number(next());
const target = Number(next());
const nums = [];
for (let i = 0; i < n; i++) nums.push(Number(next()));
console.log(twoSum(nums, target).join(' '));
