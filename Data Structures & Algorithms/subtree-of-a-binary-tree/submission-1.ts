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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root: TreeNode | null, subRoot: TreeNode | null): boolean {
        if (root === null && subRoot === null) return true
        if (!root || !subRoot) return false

        function isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
            if (p === null && q === null) return true
            if (!p || !q) return false
            if (p.val !== q.val) return false

            return true && isSameTree(p.left, q.left) && isSameTree(p.right, q.right)
        }

        return isSameTree(root, subRoot) || this.isSubtree(root.left, subRoot) || this.isSubtree(root.right, subRoot)

    }
}
