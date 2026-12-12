class Solution {
    public int leastInterval(String[] tasks, int n) {
        int[] counts = new int[26];
        for (String t : tasks) counts[t.charAt(0) - 'A']++;
        int maxCount = 0, tied = 0;
        for (int c : counts) maxCount = Math.max(maxCount, c);
        for (int c : counts) if (c == maxCount) tied++;
        return Math.max(tasks.length, (maxCount - 1) * (n + 1) + tied);
    }
}
