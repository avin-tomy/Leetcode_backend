/**
 * Definition for a binary tree node:
 * class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
 * }
 */

class Solution {
    private Map<Integer, Integer> index;
    private int[] pre;
    private int pos;

    private TreeNode build(int lo, int hi) {
        if (lo > hi) return null;
        TreeNode root = new TreeNode(pre[pos++]);
        int mid = index.get(root.val);
        root.left = build(lo, mid - 1);
        root.right = build(mid + 1, hi);
        return root;
    }

    public TreeNode buildTree(int[] preorder, int[] inorder) {
        index = new HashMap<>();
        for (int i = 0; i < inorder.length; i++) index.put(inorder[i], i);
        pre = preorder;
        pos = 0;
        return build(0, inorder.length - 1);
    }
}
