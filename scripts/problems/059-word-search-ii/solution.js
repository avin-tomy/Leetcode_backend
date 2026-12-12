/**
 * @param {string[][]} board
 * @param {string[]} words
 * @return {string[]}
 */
function findWords(board, words) {
    const root = {};
    for (const word of words) {
        let node = root;
        for (const ch of word) {
            if (!node[ch]) node[ch] = {};
            node = node[ch];
        }
        node.$ = word;
    }
    const found = [];
    const dfs = (r, c, parent) => {
        if (r < 0 || c < 0 || r >= board.length || c >= board[0].length) return;
        const ch = board[r][c];
        const node = parent[ch];
        if (ch === '#' || !node) return;
        if (node.$) { found.push(node.$); delete node.$; }
        board[r][c] = '#';
        dfs(r + 1, c, node);
        dfs(r - 1, c, node);
        dfs(r, c + 1, node);
        dfs(r, c - 1, node);
        board[r][c] = ch;
    };
    for (let r = 0; r < board.length; r++)
        for (let c = 0; c < board[0].length; c++) dfs(r, c, root);
    return found;
}
