import sys


def two_sum(nums, target):
    # One pass: remember each value's index and look up the complement.
    seen = {}
    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i
    return []


def main():
    data = sys.stdin.read().split()
    n, target = int(data[0]), int(data[1])
    nums = [int(x) for x in data[2:2 + n]]
    print(" ".join(map(str, two_sum(nums, target))))


if __name__ == "__main__":
    main()
