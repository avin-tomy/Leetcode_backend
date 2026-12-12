import sys


def max_profit(prices):
    # Return the best profit from one buy followed by one later sell (0 if none).
    # Track the cheapest price so far; sell today if it beats the best profit.
    best, lowest = 0, float("inf")
    for price in prices:
        lowest = min(lowest, price)
        best = max(best, price - lowest)
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    prices = [int(x) for x in data[1:1 + n]]
    print(max_profit(prices))


if __name__ == "__main__":
    main()
