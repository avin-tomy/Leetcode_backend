/**
 * @param {number[]} nums
 * @return {number}
 */
function rob(nums) {
    if (nums.length === 1) return nums[0];
    const line = (houses) => {
        let skip = 0;
        let take = 0;
        for (const x of houses) [skip, take] = [Math.max(skip, take), skip + x];
        return Math.max(skip, take);
    };
    return Math.max(line(nums.slice(1)), line(nums.slice(0, -1)));
}
