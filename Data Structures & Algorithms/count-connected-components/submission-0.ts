class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {number}
     */
    countComponents(n: number, edges: number[][]): number {
        if (!n) return 0
        let count = 0
        const visited = new Set()

        const adjList = new Array(n).fill(null).map(() => [])
        edges.forEach(([a, b]) => {
            adjList[a].push(b)
            adjList[b].push(a)
        })

        function dfs(node: number, parent: number): void {
            if (visited.has(node)) return
            visited.add(node)

            if (adjList[node].length === 0) return

            for (let i = 0; i < adjList[node].length; i++) {
                const nei = adjList[node][i]
                if (!visited.has(nei) && nei !== parent) dfs(nei, node)
            }
        }

        for (let i = 0; i < n; i++) {
            if (!visited.has(i)) {
                count += 1
                dfs(i, -1)
            }
        }

        return count
    }
}
