class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const isVisited = {}

        for (let item of nums) {
            if (item in isVisited) return true
            else isVisited[item] = true
        }

        return false
    }
}
