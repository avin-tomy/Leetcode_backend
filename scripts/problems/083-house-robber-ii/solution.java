class Solution {
    private int line(int[] nums, int from, int to) {
        int skip = 0, take = 0;
        for (int i = from; i <= to; i++) {
            int newTake = skip + nums[i];
            skip = Math.max(skip, take);
            take = newTake;
        }
        return Math.max(skip, take);
    }

    public int rob(int[] nums) {
        if (nums.length == 1) return nums[0];
        return Math.max(line(nums, 1, nums.length - 1), line(nums, 0, nums.length - 2));
    }
}
