import sys


def coin_change(coins, amount):
    # Return the fewest coins that add up to amount, or -1 if it can't be made.
    # You have an unlimited number of each coin.
    # dp[a] = fewest coins for amount a, built up from 0.
    INF = amount + 1
    dp = [0] + [INF] * amount
    for a in range(1, amount + 1):
        for coin in coins:
            if coin <= a and dp[a - coin] + 1 < dp[a]:
                dp[a] = dp[a - coin] + 1
    return dp[amount] if dp[amount] != INF else -1


def main():
    data = sys.stdin.read().split()
    n, amount = int(data[0]), int(data[1])
    coins = [int(x) for x in data[2:2 + n]]
    print(coin_change(coins, amount))


if __name__ == "__main__":
    main()
