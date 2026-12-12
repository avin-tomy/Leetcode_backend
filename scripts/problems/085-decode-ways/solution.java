class Solution {
    public int numDecodings(String s) {
        int prev = 1, curr = s.charAt(0) == '0' ? 0 : 1;
        for (int i = 1; i < s.length(); i++) {
            int next = 0, two = Integer.parseInt(s.substring(i - 1, i + 1));
            if (s.charAt(i) != '0') next += curr;
            if (two >= 10 && two <= 26) next += prev;
            prev = curr;
            curr = next;
        }
        return curr;
    }
}
