import bisect
import heapq
import math
import sys
from collections import Counter, defaultdict, deque
from typing import Dict, List, Optional, Set, Tuple

# @@USER_CODE@@


def _main():
    data = sys.stdin.read().split()
    rows = int(data[0])
    grid = [list(data[2 + r]) for r in range(rows)]
    print(Solution().numIslands(grid))


if __name__ == "__main__":
    _main()
