/**
 * @param {string} text1
 * @param {string} text2
 * @return {number}
 */
function longestCommonSubsequence(text1, text2) {
    let prev = new Array(text2.length + 1).fill(0);
    for (const a of text1) {
        const curr = [0];
        for (let j = 0; j < text2.length; j++)
            curr.push(a === text2[j] ? prev[j] + 1 : Math.max(prev[j + 1], curr[j]));
        prev = curr;
    }
    return prev[text2.length];
}
