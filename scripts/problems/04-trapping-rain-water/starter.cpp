#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

// height[i] is the height of bar i (width 1). Return the total units of trapped water.
long long trap(const vector<int>& height) {
    // Write your solution here
    return 0;
}

int main() {
    int n;
    cin >> n;
    vector<int> height(n);
    for (auto& h : height) cin >> h;
    cout << trap(height) << "\n";
    return 0;
}
