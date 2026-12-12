class Solution {
public:
    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
        vector<int>& a = nums1.size() <= nums2.size() ? nums1 : nums2;
        vector<int>& b = nums1.size() <= nums2.size() ? nums2 : nums1;
        int m = a.size(), n = b.size(), half = (m + n + 1) / 2, lo = 0, hi = m;
        while (true) {
            int i = (lo + hi) / 2, j = half - i;
            long long aLeft = i > 0 ? a[i - 1] : LLONG_MIN, aRight = i < m ? a[i] : LLONG_MAX;
            long long bLeft = j > 0 ? b[j - 1] : LLONG_MIN, bRight = j < n ? b[j] : LLONG_MAX;
            if (aLeft <= bRight && bLeft <= aRight) {
                if ((m + n) % 2 == 1) return (double) max(aLeft, bLeft);
                return (max(aLeft, bLeft) + min(aRight, bRight)) / 2.0;
            }
            if (aLeft > bRight) hi = i - 1;
            else lo = i + 1;
        }
    }
};
