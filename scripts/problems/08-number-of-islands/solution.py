import sys


def num_islands(grid):
    # grid is a list of rows; each row is a list of '1' (land) and '0' (water) characters.
    # Return the number of islands (groups of land connected up, down, left or right).
    # Flood-fill each unvisited land cell with an explicit stack (no recursion limit issues).
    rows = len(grid)
    cols = len(grid[0]) if rows else 0
    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != "1":
                continue
            count += 1
            grid[r][c] = "0"
            stack = [(r, c)]
            while stack:
                y, x = stack.pop()
                for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                    if 0 <= ny < rows and 0 <= nx < cols and grid[ny][nx] == "1":
                        grid[ny][nx] = "0"
                        stack.append((ny, nx))
    return count


def main():
    data = sys.stdin.read().split()
    rows = int(data[0])
    grid = [list(data[2 + r]) for r in range(rows)]
    print(num_islands(grid))


if __name__ == "__main__":
    main()
