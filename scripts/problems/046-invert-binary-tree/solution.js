/**
 * Definition for a binary tree node:
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
 * }
 */

/**
 * @param {TreeNode|null} root
 * @return {TreeNode|null}
 */
function invertTree(root) {
    if (!root) return null;
    const left = invertTree(root.left);
    root.left = invertTree(root.right);
    root.right = left;
    return root;
}
