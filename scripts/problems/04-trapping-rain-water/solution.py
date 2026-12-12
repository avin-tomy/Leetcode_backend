import sys


def trap(height):
    # height[i] is the height of bar i (width 1). Return the total units of trapped water.
    # Two pointers: the lower side is bounded by its own running max, so settle it and move inward.
    left, right = 0, len(height) - 1
    left_max = right_max = water = 0
    while left < right:
        if height[left] < height[right]:
            left_max = max(left_max, height[left])
            water += left_max - height[left]
            left += 1
        else:
            right_max = max(right_max, height[right])
            water += right_max - height[right]
            right -= 1
    return water


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    height = [int(x) for x in data[1:1 + n]]
    print(trap(height))


if __name__ == "__main__":
    main()
