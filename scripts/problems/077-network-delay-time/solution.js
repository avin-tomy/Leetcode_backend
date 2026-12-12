/**
 * @param {number[][]} times
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function networkDelayTime(times, n, k) {
    // Dijkstra with an O(n^2) scan (n is at most 100).
    const dist = new Array(n + 1).fill(Infinity);
    const done = new Array(n + 1).fill(false);
    const graph = Array.from({ length: n + 1 }, () => []);
    for (const [u, v, w] of times) graph[u].push([v, w]);
    dist[k] = 0;
    for (let round = 0; round < n; round++) {
        let node = -1;
        for (let i = 1; i <= n; i++) if (!done[i] && (node === -1 || dist[i] < dist[node])) node = i;
        if (dist[node] === Infinity) break;
        done[node] = true;
        for (const [next, w] of graph[node]) dist[next] = Math.min(dist[next], dist[node] + w);
    }
    let best = 0;
    for (let i = 1; i <= n; i++) best = Math.max(best, dist[i]);
    return best === Infinity ? -1 : best;
}
