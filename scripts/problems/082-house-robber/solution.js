/**
 * @param {number[]} nums
 * @return {number}
 */
function rob(nums) {
    let skip = 0;
    let take = 0;
    for (const x of nums) [skip, take] = [Math.max(skip, take), skip + x];
    return Math.max(skip, take);
}
