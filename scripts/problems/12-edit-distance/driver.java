import java.io.*;
import java.util.*;

// @@USER_CODE@@

public class Main {
    public static void main(String[] args) throws IOException {
        StringTokenizer in = readAll();
        String word1 = in.nextToken();
        String word2 = in.nextToken();
        System.out.println(new Solution().minDistance(word1, word2));
    }

    static StringTokenizer readAll() throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) sb.append(line).append(' ');
        return new StringTokenizer(sb.toString());
    }
}
