class Solution {
public:
    bool wordBreak(string s, vector<string>& wordDict) {
        unordered_set<string> words(wordDict.begin(), wordDict.end());
        vector<bool> ok(s.size() + 1, false);
        ok[0] = true;
        for (int i = 1; i <= (int) s.size(); i++)
            for (int j = max(0, i - 20); j < i && !ok[i]; j++)
                if (ok[j] && words.count(s.substr(j, i - j))) ok[i] = true;
        return ok[s.size()];
    }
};
