# Definition for a binary tree node:
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right

class Solution:
    def buildTree(self, preorder: List[int], inorder: List[int]) -> Optional[TreeNode]:
        # The next preorder value is the root; its inorder position splits left and right subtrees.
        index = {v: i for i, v in enumerate(inorder)}
        pos = 0
        def build(lo, hi):
            nonlocal pos
            if lo > hi:
                return None
            root = TreeNode(preorder[pos])
            pos += 1
            mid = index[root.val]
            root.left = build(lo, mid - 1)
            root.right = build(mid + 1, hi)
            return root
        return build(0, len(inorder) - 1)
