/**
 * @param {number[][]} points
 * @return {number}
 */
function minCostConnectPoints(points) {
    const n = points.length;
    const dist = new Array(n).fill(Infinity);
    const inTree = new Array(n).fill(false);
    dist[0] = 0;
    let total = 0;
    for (let round = 0; round < n; round++) {
        let u = -1;
        for (let i = 0; i < n; i++) if (!inTree[i] && (u === -1 || dist[i] < dist[u])) u = i;
        inTree[u] = true;
        total += dist[u];
        for (let v = 0; v < n; v++) {
            if (inTree[v]) continue;
            const d = Math.abs(points[u][0] - points[v][0]) + Math.abs(points[u][1] - points[v][1]);
            if (d < dist[v]) dist[v] = d;
        }
    }
    return total;
}
