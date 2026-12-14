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
        if (!root) return true
        const values = []

        function dfs(node: TreeNode | null): void {
            if (!node) return
            dfs(node.left)
            values.push(node.val)
            dfs(node.right)
        }

        dfs(root)

        let isSorted = true
        for (let index = 1; index < values.length; index++) {
            if (values[index] > values[index - 1] && isSorted) { isSorted = true }
            else { isSorted = false }
        }

        return isSorted
    }
}
