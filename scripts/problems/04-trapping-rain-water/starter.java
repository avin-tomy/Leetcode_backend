import java.io.*;
import java.util.*;

public class Main {
    // height[i] is the height of bar i (width 1). Return the total units of trapped water.
    static long trap(int[] height) {
        // Write your solution here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        StringTokenizer in = readAll();
        int n = Integer.parseInt(in.nextToken());
        int[] height = new int[n];
        for (int i = 0; i < n; i++) height[i] = Integer.parseInt(in.nextToken());
        System.out.println(trap(height));
    }

    static StringTokenizer readAll() throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) sb.append(line).append(' ');
        return new StringTokenizer(sb.toString());
    }
}
