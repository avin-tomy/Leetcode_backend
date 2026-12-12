import java.io.*;
import java.util.*;

public class Main {
    // grid[r][c] is '1' (land) or '0' (water).
    // Return the number of islands (groups of land connected up, down, left or right).
    static int numIslands(char[][] grid) {
        // Flood-fill each unvisited land cell with an explicit stack (no recursion depth issues).
        int rows = grid.length, cols = rows > 0 ? grid[0].length : 0, count = 0;
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        Deque<int[]> stack = new ArrayDeque<>();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] != '1') continue;
                count++;
                grid[r][c] = '0';
                stack.push(new int[] {r, c});
                while (!stack.isEmpty()) {
                    int[] cell = stack.pop();
                    for (int[] d : dirs) {
                        int ny = cell[0] + d[0], nx = cell[1] + d[1];
                        if (ny >= 0 && ny < rows && nx >= 0 && nx < cols && grid[ny][nx] == '1') {
                            grid[ny][nx] = '0';
                            stack.push(new int[] {ny, nx});
                        }
                    }
                }
            }
        }
        return count;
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
