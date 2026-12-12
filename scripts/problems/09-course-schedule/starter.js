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
    // Write your solution here
    return false;
}

const n = Number(next());
const m = Number(next());
const prerequisites = [];
for (let i = 0; i < m; i++) prerequisites.push([Number(next()), Number(next())]);
console.log(canFinish(n, prerequisites) ? 'true' : 'false');
