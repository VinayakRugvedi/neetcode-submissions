class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid: string[][]): number {
        if (!grid) return 0

        let islands = 0
        const rows = grid.length, cols = grid[0].length
        const visited = new Set<string>()

        function bfs(row, col) {
            const q = [[row, col]]
            visited.add(`${row},${col}`)
            const directions = [[-1, 0], [0, 1], [1, 0], [0, -1]]

            while (q.length > 0) {
                const [curR, curC] = q.shift()!

                directions.forEach(([dr, dc]) => {
                    const r = curR + dr, c = curC + dc

                    if (r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] === "1" && !visited.has(`${r},${c}`)) {
                        visited.add(`${r},${c}`)
                        q.push([r, c])
                    }
                })
            }
        }

        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                if (grid[i][j] === "1" && !visited.has(`${i},${j}`)) {
                    islands++
                    bfs(i, j)
                }
            }
        }

        return islands
    }
}
