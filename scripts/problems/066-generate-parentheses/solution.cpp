class Solution {
public:
    void backtrack(int n, const string& current, int open, int close, vector<string>& result) {
        if ((int) current.size() == 2 * n) {
            result.push_back(current);
            return;
        }
        if (open < n) backtrack(n, current + "(", open + 1, close, result);
        if (close < open) backtrack(n, current + ")", open, close + 1, result);
    }

    vector<string> generateParenthesis(int n) {
        vector<string> result;
        backtrack(n, "", 0, 0, result);
        return result;
    }
};
