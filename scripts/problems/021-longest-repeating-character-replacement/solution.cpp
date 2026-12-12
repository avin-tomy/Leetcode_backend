class Solution {
public:
    int characterReplacement(string s, int k) {
        int count[26] = {0};
        int left = 0, bestFreq = 0, best = 0;
        for (int right = 0; right < (int) s.size(); right++) {
            bestFreq = max(bestFreq, ++count[s[right] - 'A']);
            while (right - left + 1 - bestFreq > k) count[s[left++] - 'A']--;
            best = max(best, right - left + 1);
        }
        return best;
    }
};
