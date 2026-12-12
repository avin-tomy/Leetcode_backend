import sys


class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def merge_two_lists(list1, list2):
    # Merge two sorted linked lists into one sorted list by splicing their nodes together. Return its head.
    # Write your solution here
    return list1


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
    n, m = int(data[0]), int(data[1])
    list1 = build(int(x) for x in data[2:2 + n])
    list2 = build(int(x) for x in data[2 + n:2 + n + m])
    print(" ".join(map(str, to_list(merge_two_lists(list1, list2)))))


if __name__ == "__main__":
    main()
