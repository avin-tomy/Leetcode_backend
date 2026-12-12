class Solution {
public:
    int carFleet(int target, vector<int>& position, vector<int>& speed) {
        vector<pair<int, int>> cars;
        for (size_t i = 0; i < position.size(); i++) cars.push_back({position[i], speed[i]});
        sort(cars.rbegin(), cars.rend());
        int fleets = 0;
        double slowest = 0;
        for (const auto& car : cars) {
            double time = (double) (target - car.first) / car.second;
            if (time > slowest) {
                fleets++;
                slowest = time;
            }
        }
        return fleets;
    }
};
