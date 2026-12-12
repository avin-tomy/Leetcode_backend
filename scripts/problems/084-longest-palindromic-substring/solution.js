/**
 * @param {string} s
 * @return {string}
 */
function longestPalindrome(s) {
    let bestStart = 0;
    let bestLen = 1;
    for (let i = 0; i < s.length; i++) {
        for (let extra = 0; extra < 2; extra++) {
            let lo = i;
            let hi = i + extra;
            while (lo >= 0 && hi < s.length && s[lo] === s[hi]) { lo--; hi++; }
            if (hi - lo - 1 > bestLen) { bestStart = lo + 1; bestLen = hi - lo - 1; }
        }
    }
    return s.slice(bestStart, bestStart + bestLen);
}
