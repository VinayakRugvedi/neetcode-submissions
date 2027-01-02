class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {boolean}
     */
    validTree(n: number, edges: number[][]): boolean {
        if (!n) return true 
        
        if (edges.length > n - 1) return false

        const adjList = new Array(n).fill(null).map(() => [])
        edges.forEach(([a, b]) => {
            adjList[a].push(b)
            adjList[b].push(a)
        })
        const visited = {}

        function hasCycle(node: number, parent: number): boolean {
            visited[node] = true
            if (adjList[node].length === 0) return false

            for (let i = 0; i < adjList[node].length; i++) {
                const nei = adjList[node][i]
                if (nei === parent) continue
                if (nei in visited) return true
                if (hasCycle(nei, node)) return true
            }
            return false
        }

        return !hasCycle(0, -1) && Object.keys(visited).length === n
    }
}
