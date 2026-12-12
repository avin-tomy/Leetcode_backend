class Solution {
    // prerequisites[i] = [a, b] means course b must be taken before course a.
    // Return true if every course can be finished.
    public boolean canFinish(int numCourses, int[][] prerequisites) {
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
}
