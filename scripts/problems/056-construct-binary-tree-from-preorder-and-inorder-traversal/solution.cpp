/**
 * Definition for a binary tree node:
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */

class Solution {
public:
    TreeNode* build(const vector<int>& pre, unordered_map<int, int>& index, int& pos, int lo, int hi) {
        if (lo > hi) return nullptr;
        TreeNode* root = new TreeNode(pre[pos++]);
        int mid = index[root->val];
        root->left = build(pre, index, pos, lo, mid - 1);
        root->right = build(pre, index, pos, mid + 1, hi);
        return root;
    }

    TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {
        unordered_map<int, int> index;
        for (int i = 0; i < (int) inorder.size(); i++) index[inorder[i]] = i;
        int pos = 0;
        return build(preorder, index, pos, 0, inorder.size() - 1);
    }
};
