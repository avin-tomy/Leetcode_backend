import bisect
import heapq
import math
import sys
from collections import Counter, defaultdict, deque
from typing import Dict, List, Optional, Set, Tuple

# @@USER_CODE@@


def _main():
    data = sys.stdin.read().split()
    print(Solution().climbStairs(int(data[0])))


if __name__ == "__main__":
    _main()
