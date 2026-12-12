class Solution {
public:
    vector<string> letterCombinations(string digits) {
        if (digits.empty()) return {};
        const string letters[] = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};
        vector<string> result{""};
        for (char d : digits) {
            vector<string> next;
            for (const string& prefix : result)
                for (char ch : letters[d - '0']) next.push_back(prefix + ch);
            result = next;
        }
        return result;
    }
};
