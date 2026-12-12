class Solution {
    private static class Trie {
        Trie[] next = new Trie[26];
        String word;
    }

    private void dfs(char[][] board, int r, int c, Trie parent, List<String> found) {
        if (r < 0 || c < 0 || r >= board.length || c >= board[0].length) return;
        char ch = board[r][c];
        if (ch == '#' || parent.next[ch - 'a'] == null) return;
        Trie node = parent.next[ch - 'a'];
        if (node.word != null) { found.add(node.word); node.word = null; }
        board[r][c] = '#';
        dfs(board, r + 1, c, node, found);
        dfs(board, r - 1, c, node, found);
        dfs(board, r, c + 1, node, found);
        dfs(board, r, c - 1, node, found);
        board[r][c] = ch;
    }

    public List<String> findWords(char[][] board, String[] words) {
        Trie root = new Trie();
        for (String word : words) {
            Trie node = root;
            for (char ch : word.toCharArray()) {
                if (node.next[ch - 'a'] == null) node.next[ch - 'a'] = new Trie();
                node = node.next[ch - 'a'];
            }
            node.word = word;
        }
        List<String> found = new ArrayList<>();
        for (int r = 0; r < board.length; r++)
            for (int c = 0; c < board[0].length; c++) dfs(board, r, c, root, found);
        return found;
    }
}
