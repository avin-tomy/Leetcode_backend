import java.io.*;
import java.util.*;

public class Main {
    // Return the minimum number of single-character inserts, deletes or replacements
    // needed to turn word1 into word2.
    static int minDistance(String word1, String word2) {
        // Write your solution here
        return 0;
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
