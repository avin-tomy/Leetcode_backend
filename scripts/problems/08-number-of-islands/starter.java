import java.io.*;
import java.util.*;

public class Main {
    // grid[r][c] is '1' (land) or '0' (water).
    // Return the number of islands (groups of land connected up, down, left or right).
    static int numIslands(char[][] grid) {
        // Write your solution here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        StringTokenizer in = readAll();
        int rows = Integer.parseInt(in.nextToken());
        in.nextToken(); // column count (each row token already has that many characters)
        char[][] grid = new char[rows][];
        for (int r = 0; r < rows; r++) grid[r] = in.nextToken().toCharArray();
        System.out.println(numIslands(grid));
    }

    static StringTokenizer readAll() throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) sb.append(line).append(' ');
        return new StringTokenizer(sb.toString());
    }
}
