/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node: Node | null): Node {
        if (!node) return null
        const oldToNew = {}

        function dfs(node: Node) {
            if (node.val in oldToNew) return oldToNew[node.val]

            const copy = new Node(node.val)
            oldToNew[node.val] = copy

            for (const nei of node.neighbors) {
                const neiCopy = dfs(nei)
                oldToNew[nei.val] = neiCopy
                copy.neighbors.push(neiCopy)
            }
      
            return copy
        }

        return dfs(node)
    }
}
