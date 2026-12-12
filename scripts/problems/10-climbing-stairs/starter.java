import java.io.*;
import java.util.*;

public class Main {
    // You can climb 1 or 2 steps at a time. Return the number of distinct ways to reach step n.
    static long climbStairs(int n) {
        // Write your solution here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        StringTokenizer in = readAll();
        System.out.println(climbStairs(Integer.parseInt(in.nextToken())));
    }

    static StringTokenizer readAll() throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) sb.append(line).append(' ');
        return new StringTokenizer(sb.toString());
    }
}
