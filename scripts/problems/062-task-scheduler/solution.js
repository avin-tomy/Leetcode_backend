/**
 * @param {string[]} tasks
 * @param {number} n
 * @return {number}
 */
function leastInterval(tasks, n) {
    const counts = new Array(26).fill(0);
    for (const t of tasks) counts[t.charCodeAt(0) - 65]++;
    const maxCount = Math.max(...counts);
    const tied = counts.filter((c) => c === maxCount).length;
    return Math.max(tasks.length, (maxCount - 1) * (n + 1) + tied);
}
