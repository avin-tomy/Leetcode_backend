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
    // One pass: remember each value's index and look up the complement.
    const seen = new Map();
    for (let i = 0; i < nums.length; i++) {
        const need = target - nums[i];
        if (seen.has(need)) return [seen.get(need), i];
        seen.set(nums[i], i);
    }
    return [];
}

const n = Number(next());
const target = Number(next());
const nums = [];
for (let i = 0; i < n; i++) nums.push(Number(next()));
console.log(twoSum(nums, target).join(' '));
