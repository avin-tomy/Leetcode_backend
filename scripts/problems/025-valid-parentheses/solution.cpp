class Solution {
public:
    bool isValid(string s) {
        string stack;
        for (char ch : s) {
            if (ch == '(' || ch == '[' || ch == '{') {
                stack.push_back(ch);
            } else {
                if (stack.empty()) return false;
                char open = stack.back();
                stack.pop_back();
                if ((ch == ')' && open != '(') || (ch == ']' && open != '[') || (ch == '}' && open != '{')) return false;
            }
        }
        return stack.empty();
    }
};
