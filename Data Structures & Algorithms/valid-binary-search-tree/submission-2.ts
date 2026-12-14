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
    isValidBST(root: TreeNode | null): boolean {
        const values = []

        function dfs(node: TreeNode | null): void {
            if (!node) return
            dfs(node.left)
            values.push(node.val)
            dfs(node.right)
        }

        dfs(root)
        if (values.length <= 1) return true

        let isSorted = true
        for (let index = 1; index < values.length; index++) {
            if (values[index] > values[index - 1] && isSorted) { isSorted = true }
            else { isSorted = false }
        }

        return isSorted

        // function preOrderDfs(node: TreeNode | null): boolean {
        //     if (!node) return true

        //     preOrderDfs(node.left)
        //     const recentValue = values.length > 0 ? values[values.length - 1] : null
        //     if (recentValue !== null) {
        //         if (node.val >= recentValue) {
        //             values.push(node.val)
        //             preOrderDfs(node.right)
        //         } else {
        //             return false
        //         }
        //     } else {
        //         values.push(node.val)
        //         preOrderDfs(node.right)
        //     }

        //     return true
        // }

        // return preOrderDfs(root)
    }
}
