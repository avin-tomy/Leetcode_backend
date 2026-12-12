class Solution {
public:
    string decodeString(string s) {
        vector<pair<string, int>> stack;
        string current;
        int k = 0;
        for (char ch : s) {
            if (isdigit((unsigned char) ch)) {
                k = k * 10 + (ch - '0');
            } else if (ch == '[') {
                stack.push_back({current, k});
                current.clear();
                k = 0;
            } else if (ch == ']') {
                string prev = stack.back().first;
                int times = stack.back().second;
                stack.pop_back();
                for (int i = 0; i < times; i++) prev += current;
                current = prev;
            } else {
                current += ch;
            }
        }
        return current;
    }
};
