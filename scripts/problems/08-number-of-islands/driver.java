import java.io.*;
import java.util.*;

// @@USER_CODE@@

public class Main {
    public static void main(String[] args) throws IOException {
        StringTokenizer in = readAll();
        int rows = Integer.parseInt(in.nextToken());
        in.nextToken(); // column count (each row token already has that many characters)
        char[][] grid = new char[rows][];
        for (int r = 0; r < rows; r++) grid[r] = in.nextToken().toCharArray();
        System.out.println(new Solution().numIslands(grid));
    }

    static StringTokenizer readAll() throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) sb.append(line).append(' ');
        return new StringTokenizer(sb.toString());
    }
}
