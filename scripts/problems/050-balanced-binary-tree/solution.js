/**
 * Definition for a binary tree node:
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
 * }
 */

/**
 * @param {TreeNode|null} root
 * @return {boolean}
 */
function isBalanced(root) {
    const height = (node) => {
        if (!node) return 0;
        const left = height(node.left);
        const right = height(node.right);
        if (left < 0 || right < 0 || Math.abs(left - right) > 1) return -1;
        return 1 + Math.max(left, right);
    };
    return height(root) >= 0;
}
