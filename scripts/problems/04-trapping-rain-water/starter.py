import sys


def trap(height):
    # height[i] is the height of bar i (width 1). Return the total units of trapped water.
    # Write your solution here
    return 0


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    height = [int(x) for x in data[1:1 + n]]
    print(trap(height))


if __name__ == "__main__":
    main()
