/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function topKFrequent(nums, k) {
    const count = new Map();
    for (const num of nums) count.set(num, (count.get(num) || 0) + 1);
    const buckets = Array.from({ length: nums.length + 1 }, () => []);
    for (const [num, freq] of count) buckets[freq].push(num);
    const result = [];
    for (let freq = nums.length; freq > 0 && result.length < k; freq--) {
        for (const num of buckets[freq]) {
            if (result.length < k) result.push(num);
        }
    }
    return result;
}
