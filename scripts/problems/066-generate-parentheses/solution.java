class Solution {
    private void backtrack(int n, StringBuilder current, int open, int close, List<String> result) {
        if (current.length() == 2 * n) {
            result.add(current.toString());
            return;
        }
        if (open < n) {
            current.append('(');
            backtrack(n, current, open + 1, close, result);
            current.deleteCharAt(current.length() - 1);
        }
        if (close < open) {
            current.append(')');
            backtrack(n, current, open, close + 1, result);
            current.deleteCharAt(current.length() - 1);
        }
    }

    public List<String> generateParenthesis(int n) {
        List<String> result = new ArrayList<>();
        backtrack(n, new StringBuilder(), 0, 0, result);
        return result;
    }
}
