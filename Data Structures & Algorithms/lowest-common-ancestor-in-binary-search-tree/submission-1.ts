/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {TreeNode}
     */
    lowestCommonAncestor(
        root: TreeNode | null,
        p: TreeNode | null,
        q: TreeNode | null,
    ) {
        const smaller = p.val < q.val ? p.val : q.val
        const bigger = p.val > q.val ? p.val : q.val

        

        if (root.val > smaller && root.val < bigger) return root
        if (root.val === smaller || root.val === bigger) return root
        if (p.val > root.val && q.val > root.val) return this.lowestCommonAncestor(root.right, p, q)
        return this.lowestCommonAncestor(root.left, p, q)
    }
}
