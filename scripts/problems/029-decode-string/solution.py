class Solution:
    def decodeString(self, s: str) -> str:
        # On '[' push the text so far and the repeat count; on ']' pop and expand.
        stack = []
        current, k = '', 0
        for ch in s:
            if ch.isdigit():
                k = k * 10 + int(ch)
            elif ch == '[':
                stack.append((current, k))
                current, k = '', 0
            elif ch == ']':
                prev, times = stack.pop()
                current = prev + current * times
            else:
                current += ch
        return current
