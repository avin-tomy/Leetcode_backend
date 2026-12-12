import bisect
import heapq
import math
import sys
from collections import Counter, defaultdict, deque
from typing import Dict, List, Optional, Set, Tuple

# @@USER_CODE@@


def _main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    prerequisites = [[int(data[2 + 2 * i]), int(data[3 + 2 * i])] for i in range(m)]
    print("true" if Solution().canFinish(n, prerequisites) else "false")


if __name__ == "__main__":
    _main()
