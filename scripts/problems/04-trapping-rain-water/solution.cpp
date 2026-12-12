#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

// height[i] is the height of bar i (width 1). Return the total units of trapped water.
long long trap(const vector<int>& height) {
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

int main() {
    int n;
    cin >> n;
    vector<int> height(n);
    for (auto& h : height) cin >> h;
    cout << trap(height) << "\n";
    return 0;
}
