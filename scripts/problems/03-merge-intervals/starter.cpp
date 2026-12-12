#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

// Each interval is {start, end}. Return the merged intervals sorted by start.
vector<vector<int>> merge(vector<vector<int>> intervals) {
    // Write your solution here
    return {};
}

int main() {
    int n;
    cin >> n;
    vector<vector<int>> intervals(n, vector<int>(2));
    for (auto& iv : intervals) cin >> iv[0] >> iv[1];
    for (const auto& iv : merge(intervals)) cout << iv[0] << " " << iv[1] << "\n";
    return 0;
}
