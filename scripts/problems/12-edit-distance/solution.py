import sys


def min_distance(word1, word2):
    # Return the minimum number of single-character inserts, deletes or replacements
    # needed to turn word1 into word2.
    # dp[i][j] = edits to turn the first i chars of word1 into the first j chars of word2.
    # Keep only the previous row to use O(len(word2)) memory.
    m, n = len(word1), len(word2)
    prev = list(range(n + 1))
    for i in range(1, m + 1):
        curr = [i] + [0] * n
        for j in range(1, n + 1):
            if word1[i - 1] == word2[j - 1]:
                curr[j] = prev[j - 1]
            else:
                curr[j] = 1 + min(prev[j - 1], prev[j], curr[j - 1])
        prev = curr
    return prev[n]


def main():
    word1, word2 = sys.stdin.read().split()[:2]
    print(min_distance(word1, word2))


if __name__ == "__main__":
    main()
