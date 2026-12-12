class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        for (int num : nums) count.merge(num, 1, Integer::sum);
        List<List<Integer>> buckets = new ArrayList<>();
        for (int i = 0; i <= nums.length; i++) buckets.add(new ArrayList<>());
        for (Map.Entry<Integer, Integer> e : count.entrySet()) buckets.get(e.getValue()).add(e.getKey());
        int[] result = new int[k];
        int filled = 0;
        for (int freq = nums.length; freq > 0 && filled < k; freq--) {
            for (int num : buckets.get(freq)) {
                if (filled < k) result[filled++] = num;
            }
        }
        return result;
    }
}
