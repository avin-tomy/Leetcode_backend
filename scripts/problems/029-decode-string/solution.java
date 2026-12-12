class Solution {
    public String decodeString(String s) {
        Deque<StringBuilder> texts = new ArrayDeque<>();
        Deque<Integer> counts = new ArrayDeque<>();
        StringBuilder current = new StringBuilder();
        int k = 0;
        for (char ch : s.toCharArray()) {
            if (Character.isDigit(ch)) {
                k = k * 10 + (ch - '0');
            } else if (ch == '[') {
                texts.push(current);
                counts.push(k);
                current = new StringBuilder();
                k = 0;
            } else if (ch == ']') {
                StringBuilder prev = texts.pop();
                int times = counts.pop();
                for (int i = 0; i < times; i++) prev.append(current);
                current = prev;
            } else {
                current.append(ch);
            }
        }
        return current.toString();
    }
}
