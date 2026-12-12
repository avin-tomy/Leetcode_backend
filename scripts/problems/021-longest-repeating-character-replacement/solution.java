class Solution {
    public int characterReplacement(String s, int k) {
        int[] count = new int[26];
        int left = 0, bestFreq = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            bestFreq = Math.max(bestFreq, ++count[s.charAt(right) - 'A']);
            while (right - left + 1 - bestFreq > k) count[s.charAt(left++) - 'A']--;
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
