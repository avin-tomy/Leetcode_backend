import bisect
import heapq
import math
import sys
from collections import Counter, defaultdict, deque
from typing import Dict, List, Optional, Set, Tuple

# @@USER_CODE@@


def _main():
    data = sys.stdin.read().split()
    n = int(data[0])
    intervals = [[int(data[1 + 2 * i]), int(data[2 + 2 * i])] for i in range(n)]
    print("\n".join("%d %d" % (s, e) for s, e in Solution().merge(intervals)))


if __name__ == "__main__":
    _main()
