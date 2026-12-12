/**
 * @param {string} s
 * @return {number}
 */
function numDecodings(s) {
    let prev = 1;
    let curr = s[0] === '0' ? 0 : 1;
    for (let i = 1; i < s.length; i++) {
        let next = 0;
        const two = Number(s.slice(i - 1, i + 1));
        if (s[i] !== '0') next += curr;
        if (two >= 10 && two <= 26) next += prev;
        prev = curr;
        curr = next;
    }
    return curr;
}
