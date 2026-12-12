class Solution:
    def findWords(self, board: List[List[str]], words: List[str]) -> List[str]:
        # Put the words in a trie, then DFS from every cell while following the trie.
        trie = {}
        for word in words:
            node = trie
            for ch in word:
                node = node.setdefault(ch, {})
            node['$'] = word
        rows, cols = len(board), len(board[0])
        found = []
        def dfs(r, c, parent):
            ch = board[r][c]
            node = parent[ch]
            if '$' in node:
                found.append(node.pop('$'))
            board[r][c] = '#'
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] in node:
                    dfs(nr, nc, node)
            board[r][c] = ch
            if not node:
                parent.pop(ch)
        for r in range(rows):
            for c in range(cols):
                if board[r][c] in trie:
                    dfs(r, c, trie)
        return found
