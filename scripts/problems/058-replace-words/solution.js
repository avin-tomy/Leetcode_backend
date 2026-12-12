/**
 * @param {string[]} dictionary
 * @param {string} sentence
 * @return {string}
 */
function replaceWords(dictionary, sentence) {
    const trie = {};
    for (const root of dictionary) {
        let node = trie;
        for (const ch of root) {
            if (!node[ch]) node[ch] = {};
            node = node[ch];
        }
        node.end = true;
    }
    return sentence.split(' ').map((word) => {
        let node = trie;
        for (let i = 0; i < word.length; i++) {
            node = node[word[i]];
            if (!node) break;
            if (node.end) return word.slice(0, i + 1);
        }
        return word;
    }).join(' ');
}
