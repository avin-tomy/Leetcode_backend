/**
 * @param {number[]} heights
 * @return {number}
 */
function largestRectangleArea(heights) {
    const stack = [];
    let best = 0;
    for (let i = 0; i <= heights.length; i++) {
        const h = i === heights.length ? 0 : heights[i];
        let start = i;
        while (stack.length && stack[stack.length - 1][1] > h) {
            const [index, height] = stack.pop();
            best = Math.max(best, height * (i - index));
            start = index;
        }
        stack.push([start, h]);
    }
    return best;
}
