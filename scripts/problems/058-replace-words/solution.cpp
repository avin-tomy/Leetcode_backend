class Solution {
public:
    struct Trie {
        Trie* next[26] = {};
        bool end = false;
    };

    string replaceWords(vector<string>& dictionary, string sentence) {
        Trie trie;
        for (const string& root : dictionary) {
            Trie* node = &trie;
            for (char ch : root) {
                if (!node->next[ch - 'a']) node->next[ch - 'a'] = new Trie();
                node = node->next[ch - 'a'];
            }
            node->end = true;
        }
        string result, word;
        istringstream in(sentence);
        while (in >> word) {
            if (!result.empty()) result += ' ';
            Trie* node = &trie;
            string replacement = word;
            for (size_t i = 0; i < word.size(); i++) {
                node = node->next[word[i] - 'a'];
                if (!node) break;
                if (node->end) { replacement = word.substr(0, i + 1); break; }
            }
            result += replacement;
        }
        return result;
    }
};
