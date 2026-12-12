/**
 * Merge all overlapping intervals and return them sorted by start.
 * Each interval is [start, end].
 * @param {number[][]} intervals
 * @return {number[][]}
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
