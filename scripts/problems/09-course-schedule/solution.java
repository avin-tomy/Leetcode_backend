import java.io.*;
import java.util.*;

public class Main {
    // prerequisites[i] = {a, b}: course b must be taken before course a.
    // Return true if every course can be completed.
    static boolean canFinish(int numCourses, int[][] prerequisites) {
        // Kahn's algorithm: repeatedly take courses with no remaining prerequisites.
        // If a cycle exists, some courses never reach zero and can't all be taken.
        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) graph.add(new ArrayList<>());
        int[] indegree = new int[numCourses];
        for (int[] p : prerequisites) {
            graph.get(p[1]).add(p[0]);
            indegree[p[0]]++;
        }
        Deque<Integer> queue = new ArrayDeque<>();
        for (int i = 0; i < numCourses; i++) if (indegree[i] == 0) queue.add(i);
        int taken = 0;
        while (!queue.isEmpty()) {
            int node = queue.poll();
            taken++;
            for (int nxt : graph.get(node)) {
                if (--indegree[nxt] == 0) queue.add(nxt);
            }
        }
        return taken == numCourses;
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
