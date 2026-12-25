class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums: number[]): number {
        const visited = {}

        for (let num of nums) {
            if (num in visited) {
                return num
            } else visited[num] = true
        }

        return -1
    }
}
