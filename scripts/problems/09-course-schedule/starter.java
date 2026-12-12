import java.io.*;
import java.util.*;

public class Main {
    // prerequisites[i] = {a, b}: course b must be taken before course a.
    // Return true if every course can be completed.
    static boolean canFinish(int numCourses, int[][] prerequisites) {
        // Write your solution here
        return false;
    }

    public static void main(String[] args) throws IOException {
        StringTokenizer in = readAll();
        int n = Integer.parseInt(in.nextToken());
        int m = Integer.parseInt(in.nextToken());
        int[][] prerequisites = new int[m][2];
        for (int i = 0; i < m; i++) {
            prerequisites[i][0] = Integer.parseInt(in.nextToken());
            prerequisites[i][1] = Integer.parseInt(in.nextToken());
        }
        System.out.println(canFinish(n, prerequisites) ? "true" : "false");
    }

    static StringTokenizer readAll() throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) sb.append(line).append(' ');
        return new StringTokenizer(sb.toString());
    }
}
