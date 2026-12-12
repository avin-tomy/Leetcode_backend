class Solution {
    // Return the indices [i, j] (i < j) of the two numbers that add up to target.
    public int[] twoSum(long[] nums, long target) {
        // One pass: remember each value's index and look up the complement.
        Map<Long, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            Integer j = seen.get(target - nums[i]);
            if (j != null) return new int[] {j, i};
            seen.put(nums[i], i);
        }
        return new int[0];
    }
}
