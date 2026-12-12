#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

// Each interval is {start, end}. Return the merged intervals sorted by start.
vector<vector<int>> merge(vector<vector<int>> intervals) {
    // Sort by start, then extend the last merged interval whenever the next one overlaps it.
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> merged;
    for (const auto& iv : intervals) {
        if (!merged.empty() && iv[0] <= merged.back()[1]) {
            merged.back()[1] = max(merged.back()[1], iv[1]);
        } else {
            merged.push_back(iv);
        }
    }
    return merged;
}

int main() {
    int n;
    cin >> n;
    vector<vector<int>> intervals(n, vector<int>(2));
    for (auto& iv : intervals) cin >> iv[0] >> iv[1];
    for (const auto& iv : merge(intervals)) cout << iv[0] << " " << iv[1] << "\n";
    return 0;
}
