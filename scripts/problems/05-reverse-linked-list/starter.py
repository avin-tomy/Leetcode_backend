import sys


class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def reverse_list(head):
    # Reverse the linked list and return its new head.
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
    n = int(data[0])
    head = build(int(x) for x in data[1:1 + n])
    print(" ".join(map(str, to_list(reverse_list(head)))))


if __name__ == "__main__":
    main()
