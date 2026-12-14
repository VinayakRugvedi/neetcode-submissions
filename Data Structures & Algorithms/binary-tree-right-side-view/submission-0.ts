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
     * @return {number[]}
     */
    rightSideView(root: TreeNode | null): number[] {
        if (!root) return []

        const queue = [[root]]
        const rightView = []

        while (queue.length > 0) {
            const next = []
            const curr = queue.shift()
            rightView.push(curr[curr.length - 1].val)

            for (let item of curr) {
                item.left && next.push(item.left)
                item.right && next.push(item.right)
            }

            next.length > 0 && queue.push(next)
        }

        return rightView
    }
}
