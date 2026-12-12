import sys


def two_sum(nums, target):
    # Return [i, j] with i < j and nums[i] + nums[j] == target.
    # Write your solution here
    return []


def main():
    data = sys.stdin.read().split()
    n, target = int(data[0]), int(data[1])
    nums = [int(x) for x in data[2:2 + n]]
    print(" ".join(map(str, two_sum(nums, target))))


if __name__ == "__main__":
    main()
