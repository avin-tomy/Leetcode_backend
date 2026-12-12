import sys


def coin_change(coins, amount):
    # Return the fewest coins that add up to amount, or -1 if it can't be made.
    # You have an unlimited number of each coin.
    # Write your solution here
    return -1


def main():
    data = sys.stdin.read().split()
    n, amount = int(data[0]), int(data[1])
    coins = [int(x) for x in data[2:2 + n]]
    print(coin_change(coins, amount))


if __name__ == "__main__":
    main()
