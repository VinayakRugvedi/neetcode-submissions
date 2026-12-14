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
     * @return {number[][]}
     */
    levelOrder(root: TreeNode | null): number[][] {
        const queue = [[root]]
        const list = []

        if (!root) return list

        while (queue.length) {
            const currNodes = queue.shift()
            const values = []
            const nextNodes = []
            for (let itemNode of currNodes) {
                values.push(itemNode.val)
                if (itemNode.left) nextNodes.push(itemNode.left)
                if (itemNode.right) nextNodes.push(itemNode.right)
            }
            list.push(values)
            nextNodes.length > 0 && queue.push(nextNodes)
        }

        return list
    }
}
