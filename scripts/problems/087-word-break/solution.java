class Solution {
    public boolean wordBreak(String s, List<String> wordDict) {
        Set<String> words = new HashSet<>(wordDict);
        boolean[] ok = new boolean[s.length() + 1];
        ok[0] = true;
        for (int i = 1; i <= s.length(); i++)
            for (int j = Math.max(0, i - 20); j < i && !ok[i]; j++)
                if (ok[j] && words.contains(s.substring(j, i))) ok[i] = true;
        return ok[s.length()];
    }
}
