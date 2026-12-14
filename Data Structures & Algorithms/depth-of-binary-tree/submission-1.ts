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
    maxDepth(root: TreeNode | null): number {
        return this.maxDepthDfs(root)

        let depth = 0
        const queue = []

        if (!root) return depth
        queue.push([root])
        while (queue.length > 0) {
            depth++
            const curr = queue.shift()
            const next = []
            for (const item of curr) {
                item.left && next.push(item.left)
                item.right && next.push(item.right)
            }
            next.length > 0 && queue.push(next)
        }

        return depth
    }

    maxDepthDfs(root: TreeNode | null): number {
        if (!root) return 0

        return 1 + Math.max(this.maxDepthDfs(root.left), this.maxDepthDfs(root.right))
    }
}
