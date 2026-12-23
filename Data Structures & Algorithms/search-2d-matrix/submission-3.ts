class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        const rowsCount = matrix.length, colsCount = matrix[0].length
        let low = 0, high = (rowsCount * colsCount) - 1

        while (low <= high) {
            const mid = Math.floor((low + high) / 2)
            const rowIndex = Math.floor(mid / colsCount)
            const colIndex = Math.floor(mid % colsCount)

            const value = matrix[rowIndex][colIndex]

            if (value === target) return true
            else if (target < value) high = mid - 1
            else low = mid + 1
        }

        return false
    }
}
