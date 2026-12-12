import sys


def num_islands(grid):
    # grid is a list of rows; each row is a list of '1' (land) and '0' (water) characters.
    # Return the number of islands (groups of land connected up, down, left or right).
    # Write your solution here
    return 0


def main():
    data = sys.stdin.read().split()
    rows = int(data[0])
    grid = [list(data[2 + r]) for r in range(rows)]
    print(num_islands(grid))


if __name__ == "__main__":
    main()
