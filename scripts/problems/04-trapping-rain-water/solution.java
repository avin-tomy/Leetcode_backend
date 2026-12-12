class Solution {
    // Each bar has width 1 and height height[i].
    // Return the total units of water trapped after it rains.
    public long trap(int[] height) {
        // Two pointers: the lower side is bounded by its own running max, so settle it and move inward.
        int left = 0, right = height.length - 1, leftMax = 0, rightMax = 0;
        long water = 0;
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
}
