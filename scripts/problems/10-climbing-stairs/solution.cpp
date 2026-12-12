#include <iostream>
using namespace std;

// You can climb 1 or 2 steps at a time. Return the number of distinct ways to reach step n.
long long climbStairs(int n) {
    // ways(i) = ways(i - 1) + ways(i - 2): the last move was either 1 step or 2 steps.
    long long prev = 1, curr = 1;
    for (int i = 1; i < n; i++) {
        long long nextWays = prev + curr;
        prev = curr;
        curr = nextWays;
    }
    return curr;
}

int main() {
    int n;
    cin >> n;
    cout << climbStairs(n) << "\n";
    return 0;
}
