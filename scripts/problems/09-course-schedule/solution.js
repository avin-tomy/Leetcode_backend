/**
 * prerequisites[i] = [a, b] means course b must be taken before course a.
 * Return true if every course can be finished.
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
function canFinish(numCourses, prerequisites) {
    // Kahn's algorithm: repeatedly take courses with no remaining prerequisites.
    // If a cycle exists, some courses never reach zero and can't all be taken.
    const graph = Array.from({ length: numCourses }, () => []);
    const indegree = new Array(numCourses).fill(0);
    for (const [course, pre] of prerequisites) {
        graph[pre].push(course);
        indegree[course]++;
    }
    const queue = [];
    for (let i = 0; i < numCourses; i++) if (indegree[i] === 0) queue.push(i);
    let taken = 0;
    for (let head = 0; head < queue.length; head++) {
        taken++;
        for (const nxt of graph[queue[head]]) {
            if (--indegree[nxt] === 0) queue.push(nxt);
        }
    }
    return taken === numCourses;
}
