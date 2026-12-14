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
     * @return {number}
     */
    goodNodes(root: TreeNode | null): number {
        let count = 0
        if (!root) return count

        function dfs(root, prevHighest) {
            let highest = prevHighest
            if (!root) return
            if (root.val >= prevHighest) {
                highest = root.val
                count++
            }

            dfs(root.left, highest)
            dfs(root.right, highest)
        }

        dfs(root, root.val)
        return count
    }
}
