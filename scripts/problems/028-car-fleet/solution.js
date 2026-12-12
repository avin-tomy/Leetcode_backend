/**
 * @param {number} target
 * @param {number[]} position
 * @param {number[]} speed
 * @return {number}
 */
function carFleet(target, position, speed) {
    const cars = position.map((p, i) => [p, speed[i]]).sort((a, b) => b[0] - a[0]);
    let fleets = 0;
    let slowest = 0;
    for (const [pos, spd] of cars) {
        const time = (target - pos) / spd;
        if (time > slowest) {
            fleets++;
            slowest = time;
        }
    }
    return fleets;
}
