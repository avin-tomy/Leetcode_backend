class Solution:
    def carFleet(self, target: int, position: List[int], speed: List[int]) -> int:
        # Process cars from closest to farthest; a car forms a new fleet only if it arrives later.
        cars = sorted(zip(position, speed), reverse=True)
        fleets, slowest = 0, 0.0
        for pos, spd in cars:
            time = (target - pos) / spd
            if time > slowest:
                fleets += 1
                slowest = time
        return fleets
