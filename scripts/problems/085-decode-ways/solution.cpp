class Solution {
public:
    int numDecodings(string s) {
        int prev = 1, curr = s[0] == '0' ? 0 : 1;
        for (size_t i = 1; i < s.size(); i++) {
            int next = 0, two = (s[i - 1] - '0') * 10 + (s[i] - '0');
            if (s[i] != '0') next += curr;
            if (two >= 10 && two <= 26) next += prev;
            prev = curr;
            curr = next;
        }
        return curr;
    }
};
