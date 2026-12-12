class Solution {
public:
    struct Trie {
        Trie* next[26] = {};
        string word;
    };

    void dfs(vector<vector<char>>& board, int r, int c, Trie* parent, vector<string>& found) {
        if (r < 0 || c < 0 || r >= (int) board.size() || c >= (int) board[0].size()) return;
        char ch = board[r][c];
        if (ch == '#' || !parent->next[ch - 'a']) return;
        Trie* node = parent->next[ch - 'a'];
        if (!node->word.empty()) { found.push_back(node->word); node->word.clear(); }
        board[r][c] = '#';
        dfs(board, r + 1, c, node, found);
        dfs(board, r - 1, c, node, found);
        dfs(board, r, c + 1, node, found);
        dfs(board, r, c - 1, node, found);
        board[r][c] = ch;
    }

    vector<string> findWords(vector<vector<char>>& board, vector<string>& words) {
        Trie root;
        for (const string& word : words) {
            Trie* node = &root;
            for (char ch : word) {
                if (!node->next[ch - 'a']) node->next[ch - 'a'] = new Trie();
                node = node->next[ch - 'a'];
            }
            node->word = word;
        }
        vector<string> found;
        for (int r = 0; r < (int) board.size(); r++)
            for (int c = 0; c < (int) board[0].size(); c++) dfs(board, r, c, &root, found);
        return found;
    }
};
