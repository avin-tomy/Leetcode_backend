/**
 * @param {number[][]} points
 * @param {number} k
 * @return {number[][]}
 */
function kClosest(points, k) {
    return points
        .map((p) => [p[0] * p[0] + p[1] * p[1], p])
        .sort((a, b) => a[0] - b[0])
        .slice(0, k)
        .map((entry) => entry[1]);
}
