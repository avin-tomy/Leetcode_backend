/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
function spiralOrder(matrix) {
    const result = [];
    let top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;
    while (top <= bottom && left <= right) {
        for (let c = left; c <= right; c++) result.push(matrix[top][c]);
        for (let r = top + 1; r <= bottom; r++) result.push(matrix[r][right]);
        if (top < bottom && left < right) {
            for (let c = right - 1; c >= left; c--) result.push(matrix[bottom][c]);
            for (let r = bottom - 1; r > top; r--) result.push(matrix[r][left]);
        }
        top++; bottom--; left++; right--;
    }
    return result;
}
