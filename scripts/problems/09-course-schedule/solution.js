const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

/**
 * prerequisites[i] = [a, b]: course b must be taken before course a.
 * Return true if every course can be completed.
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

const n = Number(next());
const m = Number(next());
const prerequisites = [];
for (let i = 0; i < m; i++) prerequisites.push([Number(next()), Number(next())]);
console.log(canFinish(n, prerequisites) ? 'true' : 'false');
