import java.io.*;
import java.util.*;

public class Main {
    // Return the best profit from one buy followed by one later sell (0 if none).
    static long maxProfit(long[] prices) {
        // Track the cheapest price so far; sell today if it beats the best profit.
        long best = 0, lowest = Long.MAX_VALUE;
        for (long price : prices) {
            lowest = Math.min(lowest, price);
            best = Math.max(best, price - lowest);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        StringTokenizer in = readAll();
        int n = Integer.parseInt(in.nextToken());
        long[] prices = new long[n];
        for (int i = 0; i < n; i++) prices[i] = Long.parseLong(in.nextToken());
        System.out.println(maxProfit(prices));
    }

    static StringTokenizer readAll() throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) sb.append(line).append(' ');
        return new StringTokenizer(sb.toString());
    }
}
