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
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root: TreeNode | null, k: number): number {
        if (!root) return null

        const values = []
        let kthValue = null

        function inorder(node: TreeNode | null) {
            if (!node || kthValue !== null) return null

            inorder(node.left)
            values.push(node.val)
            if (values.length === k) {
                kthValue = node.val
                return
            }
            inorder(node.right)
        }

        inorder(root)
        return kthValue
    }
}
