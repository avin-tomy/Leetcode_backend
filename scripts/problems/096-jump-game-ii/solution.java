class Solution {
    public int jump(int[] nums) {
        int jumps = 0, windowEnd = 0, furthest = 0;
        for (int i = 0; i < nums.length - 1; i++) {
            furthest = Math.max(furthest, i + nums[i]);
            if (i == windowEnd) { jumps++; windowEnd = furthest; }
        }
        return jumps;
    }
}
