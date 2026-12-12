class Solution:
    def myPow(self, x: float, n: int) -> float:
        # Fast exponentiation by repeated squaring.
        power = n
        if power < 0:
            x, power = 1 / x, -power
        result = 1.0
        while power > 0:
            if power & 1:
                result *= x
            x *= x
            power >>= 1
        return result
