import sys


def min_distance(word1, word2):
    # Return the minimum number of single-character inserts, deletes or replacements
    # needed to turn word1 into word2.
    # Write your solution here
    return 0


def main():
    word1, word2 = sys.stdin.read().split()[:2]
    print(min_distance(word1, word2))


if __name__ == "__main__":
    main()
