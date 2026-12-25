class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums: number[]): number {
        const visited = {}
        let duplicate = nums[0]

        for (let num of nums) {
            if (num in visited) {
                duplicate = num
                break
            } else visited[num] = true
        }

        return duplicate
    }
}
