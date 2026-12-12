class Solution:
    def replaceWords(self, dictionary: List[str], sentence: str) -> str:
        # Build a trie of roots; for each word walk the trie until a root ends.
        trie = {}
        for root in dictionary:
            node = trie
            for ch in root:
                node = node.setdefault(ch, {})
            node['$'] = True
        result = []
        for word in sentence.split(' '):
            node, replacement = trie, word
            for i, ch in enumerate(word):
                if ch not in node:
                    break
                node = node[ch]
                if '$' in node:
                    replacement = word[:i + 1]
                    break
            result.append(replacement)
        return ' '.join(result)
