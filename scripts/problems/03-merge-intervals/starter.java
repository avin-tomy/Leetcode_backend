import java.io.*;
import java.util.*;

public class Main {
    // intervals[i] = {start, end}. Return the merged intervals sorted by start.
    static int[][] merge(int[][] intervals) {
        // Write your solution here
        return new int[0][];
    }

    public static void main(String[] args) throws IOException {
        StringTokenizer in = readAll();
        int n = Integer.parseInt(in.nextToken());
        int[][] intervals = new int[n][2];
        for (int i = 0; i < n; i++) {
            intervals[i][0] = Integer.parseInt(in.nextToken());
            intervals[i][1] = Integer.parseInt(in.nextToken());
        }
        StringBuilder sb = new StringBuilder();
        for (int[] iv : merge(intervals)) sb.append(iv[0]).append(' ').append(iv[1]).append('\n');
        System.out.print(sb);
    }

    static StringTokenizer readAll() throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) sb.append(line).append(' ');
        return new StringTokenizer(sb.toString());
    }
}
