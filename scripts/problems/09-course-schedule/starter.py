import sys
from collections import deque


def can_finish(num_courses, prerequisites):
    # prerequisites is a list of [a, b]: course b must be taken before course a.
    # Return True if every course can be completed.
    # Write your solution here
    return False


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    prerequisites = [[int(data[2 + 2 * i]), int(data[3 + 2 * i])] for i in range(m)]
    print("true" if can_finish(n, prerequisites) else "false")


if __name__ == "__main__":
    main()
