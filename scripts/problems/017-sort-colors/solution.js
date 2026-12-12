/**
 * @param {number[]} nums
 * @return {void}
 */
function sortColors(nums) {
    let low = 0;
    let mid = 0;
    let high = nums.length - 1;
    const swap = (i, j) => { const t = nums[i]; nums[i] = nums[j]; nums[j] = t; };
    while (mid <= high) {
        if (nums[mid] === 0) swap(low++, mid++);
        else if (nums[mid] === 1) mid++;
        else swap(mid, high--);
    }
}
