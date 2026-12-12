/**
 * Each bar has width 1 and height height[i].
 * Return the total units of water trapped after it rains.
 * @param {number[]} height
 * @return {number}
 */
function trap(height) {
    // Two pointers: the lower side is bounded by its own running max, so settle it and move inward.
    let left = 0;
    let right = height.length - 1;
    let leftMax = 0;
    let rightMax = 0;
    let water = 0;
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
