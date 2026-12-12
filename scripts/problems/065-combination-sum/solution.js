/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
function combinationSum(candidates, target) {
    candidates.sort((a, b) => a - b);
    const result = [];
    const path = [];
    const backtrack = (start, remaining) => {
        if (remaining === 0) {
            result.push(path.slice());
            return;
        }
        for (let i = start; i < candidates.length && candidates[i] <= remaining; i++) {
            path.push(candidates[i]);
            backtrack(i, remaining - candidates[i]);
            path.pop();
        }
    };
    backtrack(0, target);
    return result;
}
