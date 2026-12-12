import bisect
import heapq
import math
import sys
from collections import Counter, defaultdict, deque
from functools import lru_cache
from typing import Dict, List, Optional, Set, Tuple

sys.setrecursionlimit(10000)


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


# @@USER_CODE@@


import json as _cl_json
from collections import deque as _cl_deque
from functools import cmp_to_key as _cl_cmp_to_key


def _cl_to_list(values):
    dummy = tail = ListNode()
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next


def _cl_to_tree(values):
    if not values or values[0] is None:
        return None
    root = TreeNode(values[0])
    queue = _cl_deque([root])
    i = 1
    while queue and i < len(values):
        node = queue.popleft()
        if i < len(values) and values[i] is not None:
            node.left = TreeNode(values[i])
            queue.append(node.left)
        i += 1
        if i < len(values) and values[i] is not None:
            node.right = TreeNode(values[i])
            queue.append(node.right)
        i += 1
    return root


def _cl_gen(v):
    name = type(v).__name__
    if name == 'ListNode':
        out, guard = [], 0
        while v is not None and guard < 100000:
            out.append(v.val)
            v, guard = v.next, guard + 1
        return out
    if name == 'TreeNode':
        out, queue = [], _cl_deque([v])
        while queue:
            node = queue.popleft()
            if node is None:
                out.append(None)
            else:
                out.append(node.val)
                queue.append(node.left)
                queue.append(node.right)
        while out and out[-1] is None:
            out.pop()
        return out
    if isinstance(v, (list, tuple)):
        return [_cl_gen(x) for x in v]
    return v


def _cl_rank(v):
    if v is None:
        return 0
    if isinstance(v, bool):
        return 1
    if isinstance(v, (int, float)):
        return 2
    if isinstance(v, str):
        return 3
    return 4


def _cl_cmp(a, b):
    ra, rb = _cl_rank(a), _cl_rank(b)
    if ra != rb:
        return -1 if ra < rb else 1
    if ra == 0:
        return 0
    if ra == 4:
        for x, y in zip(a, b):
            c = _cl_cmp(x, y)
            if c:
                return c
        return (len(a) > len(b)) - (len(a) < len(b))
    return (a > b) - (a < b)


def _cl_normalize(v, mode):
    if not isinstance(v, list):
        return v
    if mode == 'deep':
        v = [_cl_normalize(x, 'sort') for x in v]
    return sorted(v, key=_cl_cmp_to_key(_cl_cmp))


def _cl_output(v, kind, mode):
    if kind == 'double':
        return 'null' if v is None else '%.5f' % v
    if kind == 'node' and v is None:
        return '[]'
    v = _cl_gen(v)
    if mode:
        v = _cl_normalize(v, mode)
    return _cl_json.dumps(v, separators=(',', ':'))


def _cl_main():
    _lines = [l for l in sys.stdin.read().split('\n') if l.strip()]
    root = _cl_to_tree(_cl_json.loads(_lines[0]))
    p = _cl_json.loads(_lines[1])
    q = _cl_json.loads(_lines[2])
    _result = Solution().lowestCommonAncestor(root, p, q)
    print(_cl_output(_result, 'json', ''))


if __name__ == '__main__':
    _cl_main()
