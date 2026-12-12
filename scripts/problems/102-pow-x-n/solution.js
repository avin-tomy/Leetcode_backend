/**
 * @param {number} x
 * @param {number} n
 * @return {number}
 */
function myPow(x, n) {
    let power = n;
    if (power < 0) { x = 1 / x; power = -power; }
    let result = 1.0;
    while (power > 0) {
        if (power % 2 === 1) result *= x;
        x *= x;
        power = Math.floor(power / 2);
    }
    return result;
}
