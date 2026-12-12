class Solution {
    public List<Integer> spiralOrder(int[][] matrix) {
        List<Integer> result = new ArrayList<>();
        int top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;
        while (top <= bottom && left <= right) {
            for (int c = left; c <= right; c++) result.add(matrix[top][c]);
            for (int r = top + 1; r <= bottom; r++) result.add(matrix[r][right]);
            if (top < bottom && left < right) {
                for (int c = right - 1; c >= left; c--) result.add(matrix[bottom][c]);
                for (int r = bottom - 1; r > top; r--) result.add(matrix[r][left]);
            }
            top++; bottom--; left++; right--;
        }
        return result;
    }
}
