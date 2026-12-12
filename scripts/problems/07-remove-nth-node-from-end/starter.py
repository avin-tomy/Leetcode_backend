import sys


class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def remove_nth_from_end(head, n):
    # Remove the n-th node from the end of the list (n = 1 is the last node) and return the head.
    # Write your solution here
    return head


def build(values):
    dummy = tail = ListNode()
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next


def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out


def main():
    data = sys.stdin.read().split()
    size, n = int(data[0]), int(data[1])
    head = build(int(x) for x in data[2:2 + size])
    print(" ".join(map(str, to_list(remove_nth_from_end(head, n)))))


if __name__ == "__main__":
    main()
