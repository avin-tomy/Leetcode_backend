/**
 * @param {string} s
 * @return {boolean}
 */
function isPalindrome(s) {
    const isAlnum = (c) => /[a-z0-9]/i.test(c);
    let left = 0;
    let right = s.length - 1;
    while (left < right) {
        if (!isAlnum(s[left])) left++;
        else if (!isAlnum(s[right])) right--;
        else if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
        else { left++; right--; }
    }
    return true;
}
