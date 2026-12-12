import java.io.*;
import java.util.*;

// @@USER_CODE@@

public class Main {
    public static void main(String[] args) throws IOException {
        StringTokenizer in = readAll();
        int n = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        int[][] prerequisites = new int[m][2];
        for (int i = 0; i < m; i++) {
            prerequisites[i][0] = Integer.parseInt(in.nextToken());
            prerequisites[i][1] = Integer.parseInt(in.nextToken());
        }
        System.out.println(new Solution().canFinish(n, prerequisites) ? "true" : "false");
    }

    static StringTokenizer readAll() throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) sb.append(line).append(' ');
        return new StringTokenizer(sb.toString());
    }
}
