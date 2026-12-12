import java.io.*;
import java.util.*;

public class Main {
    // intervals[i] = {start, end}. Return the merged intervals sorted by start.
    static int[][] merge(int[][] intervals) {
        // Sort by start, then extend the last merged interval whenever the next one overlaps it.
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> merged = new ArrayList<>();
        for (int[] iv : intervals) {
            if (!merged.isEmpty() && iv[0] <= merged.get(merged.size() - 1)[1]) {
                int[] last = merged.get(merged.size() - 1);
                last[1] = Math.max(last[1], iv[1]);
            } else {
                merged.add(new int[] {iv[0], iv[1]});
            }
        }
        return merged.toArray(new int[0][]);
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
