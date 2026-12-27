class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let left = 0, right = heights.length - 1
        let area = 0

        while (left < right) {
            const width = right - left
            const height = Math.min(heights[left], heights[right])
            area = Math.max(area, width * height)

            if (heights[left] <= heights[right]) left++
            else right--
        }

        return area
    }
}
