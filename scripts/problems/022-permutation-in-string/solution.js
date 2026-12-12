/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
function checkInclusion(s1, s2) {
    if (s1.length > s2.length) return false;
    const need = new Array(26).fill(0);
    const window = new Array(26).fill(0);
    for (let i = 0; i < s1.length; i++) {
        need[s1.charCodeAt(i) - 97]++;
        window[s2.charCodeAt(i) - 97]++;
    }
    const same = () => need.every((v, i) => v === window[i]);
    if (same()) return true;
    for (let i = s1.length; i < s2.length; i++) {
        window[s2.charCodeAt(i) - 97]++;
        window[s2.charCodeAt(i - s1.length) - 97]--;
        if (same()) return true;
    }
    return false;
}
