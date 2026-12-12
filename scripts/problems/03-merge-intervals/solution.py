import sys


def merge(intervals):
    # intervals is a list of [start, end]. Return the merged intervals sorted by start.
    # Sort by start, then extend the last merged interval whenever the next one overlaps it.
    intervals.sort(key=lambda iv: iv[0])
    merged = []
    for start, end in intervals:
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    intervals = [[int(data[1 + 2 * i]), int(data[2 + 2 * i])] for i in range(n)]
    print("\n".join("%d %d" % (s, e) for s, e in merge(intervals)))


if __name__ == "__main__":
    main()
