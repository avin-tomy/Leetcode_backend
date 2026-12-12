import java.io.*;
import java.util.*;

public class Main {
    // height[i] is the height of bar i (width 1). Return the total units of trapped water.
    static long trap(int[] height) {
        // Two pointers: the lower side is bounded by its own running max, so settle it and move inward.
        int left = 0, right = height.length - 1, leftMax = 0, rightMax = 0;
        long water = 0;
        while (left < right) {
            if (height[left] < height[right]) {
                leftMax = Math.max(leftMax, height[left]);
                water += leftMax - height[left];
                left++;
            } else {
                rightMax = Math.max(rightMax, height[right]);
                water += rightMax - height[right];
                right--;
            }
        }
        return water;
    }

    public static void main(String[] args) throws IOException {
        StringTokenizer in = readAll();
        int n = Integer.parseInt(in.nextToken());
        int[] height = new int[n];
        for (int i = 0; i < n; i++) height[i] = Integer.parseInt(in.nextToken());
        System.out.println(trap(height));
    }

    static StringTokenizer readAll() throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) sb.append(line).append(' ');
        return new StringTokenizer(sb.toString());
    }
}
