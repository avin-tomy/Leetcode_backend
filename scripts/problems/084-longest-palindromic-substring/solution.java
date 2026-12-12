class Solution {
    public String longestPalindrome(String s) {
        int bestStart = 0, bestLen = 1;
        for (int i = 0; i < s.length(); i++) {
            for (int extra = 0; extra < 2; extra++) {
                int lo = i, hi = i + extra;
                while (lo >= 0 && hi < s.length() && s.charAt(lo) == s.charAt(hi)) { lo--; hi++; }
                if (hi - lo - 1 > bestLen) { bestStart = lo + 1; bestLen = hi - lo - 1; }
            }
        }
        return s.substring(bestStart, bestStart + bestLen);
    }
}
