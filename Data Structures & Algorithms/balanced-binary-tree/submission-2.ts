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
     * @return {boolean}
     */
    isBalanced(root: TreeNode | null): boolean {
        if (!root) return true

        const isBalanced = Math.abs(this.maxDepth(root.left) - this.maxDepth(root.right)) <= 1
        if (!isBalanced) return false
        return this.isBalanced(root.left) && this.isBalanced(root.right)
    }

    maxDepth(node: TreeNode | null): number {
        if (!node) return 0
        return Math.max(1 + this.maxDepth(node.left), 1 + this.maxDepth(node.right))
    }
}
