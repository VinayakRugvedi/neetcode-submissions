class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid: number[][]): number {
        let area = 0
        if (!grid) return area

        const ROWS = grid.length
        const COLS = grid[0].length
        const visited = new Set()

        function calculateArea(row, col) {
            let islandArea = 1
            visited.add(`${row},${col}`)
            const directions = [[-1, 0], [0, 1], [1, 0], [0, -1]]

            const q = [[row, col]]
            let head = 0

            while (head < q.length) {
                const [curR, curC] = q[head++]

                directions.forEach(([dr, dc]) => {
                    const r = curR + dr
                    const c = curC + dc

                    if (r >= 0 && c >= 0 && r < ROWS && c < COLS && !visited.has(`${r},${c}`) && grid[r][c] === 1) {
                        islandArea += 1
                        visited.add(`${r},${c}`)
                        q.push([r, c])
                    }
                })
            }

            area = Math.max(area, islandArea)
        }

        for (let i = 0; i < ROWS; i++) {
            for (let j = 0; j < COLS; j++) {
                if (grid[i][j] === 1 && !visited.has(`${i},${j}`)) {
                    // new island
                    calculateArea(i, j)
                }
            }
        }

        return area
    }
}
