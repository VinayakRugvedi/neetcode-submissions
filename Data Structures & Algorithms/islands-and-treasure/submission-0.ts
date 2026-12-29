class Solution {
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid: number[][]): void {
        if (!grid) return null

        const rows = grid.length
        const cols = grid[0].length

        const treasures = []
        for (let i = 0; i < grid.length; i++) {
            for (let j = 0; j < grid[0].length; j++) {
                if (grid[i][j] === 0) treasures.push([i, j])
            }
        }

        function bfs(row, col) {
            const q = [[row, col]], directions = [[-1, 0], [0, 1], [1, 0], [0, -1]]
            let head = 0
            const visited = new Set()
            visited.add(`${row},${col}`)

            while (head < q.length) {
                const [r, c] = q[head++]

                directions.forEach(([dr, dc]) => {
                    const newR = r + dr
                    const newC = c + dc

                    if (newR >= 0 && newC >= 0 && newR < rows && newC < cols && grid[newR][newC] !== 0 && grid[newR][newC] !== -1 && !visited.has(`${newR},${newC}`)) {
                        grid[newR][newC] = Math.min(1 + grid[r][c], grid[newR][newC])
                        visited.add(`${newR},${newC}`)
                        q.push([newR, newC])
                    }
                })
            }

        }

        for (let item of treasures) {
            const [row, col] = item
            bfs(row, col)
        }
    }
}
