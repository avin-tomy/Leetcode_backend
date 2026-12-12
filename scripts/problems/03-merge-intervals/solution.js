const data = require('fs').readFileSync(0, 'utf8').split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

/**
 * Merge all overlapping intervals.
 * @param {number[][]} intervals - list of [start, end]
 * @return {number[][]} merged intervals sorted by start
 */
function merge(intervals) {
    // Sort by start, then extend the last merged interval whenever the next one overlaps it.
    intervals.sort((a, b) => a[0] - b[0]);
    const merged = [];
    for (const [start, end] of intervals) {
        const last = merged[merged.length - 1];
        if (last && start <= last[1]) last[1] = Math.max(last[1], end);
        else merged.push([start, end]);
    }
    return merged;
}

const n = Number(next());
const intervals = [];
for (let i = 0; i < n; i++) intervals.push([Number(next()), Number(next())]);
console.log(merge(intervals).map((iv) => iv.join(' ')).join('\n'));
