class Solution {
public:
    int leastInterval(vector<string>& tasks, int n) {
        int counts[26] = {0};
        for (const string& t : tasks) counts[t[0] - 'A']++;
        int maxCount = *max_element(counts, counts + 26), tied = 0;
        for (int c : counts) if (c == maxCount) tied++;
        return max((int) tasks.size(), (maxCount - 1) * (n + 1) + tied);
    }
};
