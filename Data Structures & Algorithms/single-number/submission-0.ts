class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    singleNumber(nums: number[]): number {
        return nums.reduce((acc, curr) => acc ^ curr, 0)
    }
}
