class Solution {
public:
    string longestPalindrome(string s) {
        int bestStart = 0, bestLen = 1, n = s.size();
        for (int i = 0; i < n; i++) {
            for (int extra = 0; extra < 2; extra++) {
                int lo = i, hi = i + extra;
                while (lo >= 0 && hi < n && s[lo] == s[hi]) { lo--; hi++; }
                if (hi - lo - 1 > bestLen) { bestStart = lo + 1; bestLen = hi - lo - 1; }
            }
        }
        return s.substr(bestStart, bestLen);
    }
};
