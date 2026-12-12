/**
 * Definition for a binary tree node:
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
 * }
 */

/**
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @return {TreeNode|null}
 */
function buildTree(preorder, inorder) {
    const index = new Map(inorder.map((v, i) => [v, i]));
    let pos = 0;
    const build = (lo, hi) => {
        if (lo > hi) return null;
        const root = new TreeNode(preorder[pos++]);
        const mid = index.get(root.val);
        root.left = build(lo, mid - 1);
        root.right = build(mid + 1, hi);
        return root;
    };
    return build(0, inorder.length - 1);
}
