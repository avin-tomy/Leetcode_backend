/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */
function minEatingSpeed(piles, h) {
    let lo = 1;
    let hi = Math.max(...piles);
    while (lo < hi) {
        const k = Math.floor((lo + hi) / 2);
        let hours = 0;
        for (const p of piles) hours += Math.ceil(p / k);
        if (hours <= h) hi = k;
        else lo = k + 1;
    }
    return lo;
}
