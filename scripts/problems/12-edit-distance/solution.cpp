#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

// Return the minimum number of single-character inserts, deletes or replacements
// needed to turn word1 into word2.
int minDistance(const string& word1, const string& word2) {
    // dp[i][j] = edits to turn the first i chars of word1 into the first j chars of word2.
    // Keep only the previous row to use O(word2.size()) memory.
    int m = word1.size(), n = word2.size();
    vector<int> prev(n + 1), curr(n + 1);
    for (int j = 0; j <= n; j++) prev[j] = j;
    for (int i = 1; i <= m; i++) {
        curr[0] = i;
        for (int j = 1; j <= n; j++) {
            if (word1[i - 1] == word2[j - 1]) curr[j] = prev[j - 1];
            else curr[j] = 1 + min(prev[j - 1], min(prev[j], curr[j - 1]));
        }
        swap(prev, curr);
    }
    return prev[n];
}

int main() {
    string word1, word2;
    cin >> word1 >> word2;
    cout << minDistance(word1, word2) << "\n";
    return 0;
}
