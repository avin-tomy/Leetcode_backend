import sys


def merge(intervals):
    # intervals is a list of [start, end]. Return the merged intervals sorted by start.
    # Write your solution here
    return []


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    intervals = [[int(data[1 + 2 * i]), int(data[2 + 2 * i])] for i in range(n)]
    print("\n".join("%d %d" % (s, e) for s, e in merge(intervals)))


if __name__ == "__main__":
    main()
