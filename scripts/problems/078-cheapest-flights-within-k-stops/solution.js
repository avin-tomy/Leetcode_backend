/**
 * @param {number} n
 * @param {number[][]} flights
 * @param {number} src
 * @param {number} dst
 * @param {number} k
 * @return {number}
 */
function findCheapestPrice(n, flights, src, dst, k) {
    let cost = new Array(n).fill(Infinity);
    cost[src] = 0;
    for (let round = 0; round <= k; round++) {
        const next = cost.slice();
        for (const [a, b, price] of flights) if (cost[a] + price < next[b]) next[b] = cost[a] + price;
        cost = next;
    }
    return cost[dst] === Infinity ? -1 : cost[dst];
}
