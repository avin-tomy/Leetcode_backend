class Solution {
    private static class Trie {
        Trie[] next = new Trie[26];
        boolean end;
    }

    public String replaceWords(List<String> dictionary, String sentence) {
        Trie trie = new Trie();
        for (String root : dictionary) {
            Trie node = trie;
            for (char ch : root.toCharArray()) {
                if (node.next[ch - 'a'] == null) node.next[ch - 'a'] = new Trie();
                node = node.next[ch - 'a'];
            }
            node.end = true;
        }
        StringBuilder result = new StringBuilder();
        for (String word : sentence.split(" ")) {
            if (result.length() > 0) result.append(' ');
            Trie node = trie;
            String replacement = word;
            for (int i = 0; i < word.length(); i++) {
                node = node.next[word.charAt(i) - 'a'];
                if (node == null) break;
                if (node.end) { replacement = word.substring(0, i + 1); break; }
            }
            result.append(replacement);
        }
        return result.toString();
    }
}
