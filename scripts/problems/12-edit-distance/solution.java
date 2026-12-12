import java.io.*;
import java.util.*;

public class Main {
    // Return the minimum number of single-character inserts, deletes or replacements
    // needed to turn word1 into word2.
    static int minDistance(String word1, String word2) {
        // dp[i][j] = edits to turn the first i chars of word1 into the first j chars of word2.
        // Keep only the previous row to use O(word2.length()) memory.
        int m = word1.length(), n = word2.length();
        int[] prev = new int[n + 1];
        for (int j = 0; j <= n; j++) prev[j] = j;
        for (int i = 1; i <= m; i++) {
            int[] curr = new int[n + 1];
            curr[0] = i;
            for (int j = 1; j <= n; j++) {
                if (word1.charAt(i - 1) == word2.charAt(j - 1)) curr[j] = prev[j - 1];
                else curr[j] = 1 + Math.min(prev[j - 1], Math.min(prev[j], curr[j - 1]));
            }
            prev = curr;
        }
        return prev[n];
    }

    public static void main(String[] args) throws IOException {
        StringTokenizer in = readAll();
        String word1 = in.nextToken();
        String word2 = in.nextToken();
        System.out.println(minDistance(word1, word2));
    }

    static StringTokenizer readAll() throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) sb.append(line).append(' ');
        return new StringTokenizer(sb.toString());
    }
}
