class Solution {
public:
    // Each bar has width 1 and height height[i].
    // Return the total units of water trapped after it rains.
    long long trap(vector<int>& height) {
        // Two pointers: the lower side is bounded by its own running max, so settle it and move inward.
        int left = 0, right = (int)height.size() - 1, leftMax = 0, rightMax = 0;
        long long water = 0;
        while (left < right) {
            if (height[left] < height[right]) {
                leftMax = max(leftMax, height[left]);
                water += leftMax - height[left];
                left++;
            } else {
                rightMax = max(rightMax, height[right]);
                water += rightMax - height[right];
                right--;
            }
        }
        return water;
    }
};
