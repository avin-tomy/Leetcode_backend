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
    height = [int(x) for x in data[1:1 + n]]
    print(Solution().trap(height))


if __name__ == "__main__":
    _main()
