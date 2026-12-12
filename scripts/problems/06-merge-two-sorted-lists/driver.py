import bisect
import heapq
import math
import sys
from collections import Counter, defaultdict, deque
from typing import Dict, List, Optional, Set, Tuple

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


# @@USER_CODE@@


def _build_list(values):
    dummy = tail = ListNode()
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next


def _format_list(head):
    out = []
    while head:
        out.append(str(head.val))
        head = head.next
    return " ".join(out)


def _main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    list1 = _build_list(int(x) for x in data[2:2 + n])
    list2 = _build_list(int(x) for x in data[2 + n:2 + n + m])
    print(_format_list(Solution().mergeTwoLists(list1, list2)))


if __name__ == "__main__":
    _main()
