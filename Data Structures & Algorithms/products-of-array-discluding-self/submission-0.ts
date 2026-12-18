class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const leftProduct = new Array(nums.length).fill(1)
        const rightProduct = new Array(nums.length).fill(1)

        for (let index = 1; index < nums.length; index++) {
            leftProduct[index] = leftProduct[index - 1] * nums[index - 1]
        }

        for (let index = nums.length - 2; index >= 0; index--) {
            rightProduct[index] = rightProduct[index + 1] * nums[index + 1]
        }

        const result = []
        for (let index = 0; index < nums.length; index++) {
            result[index] = leftProduct[index] * rightProduct[index]
        }

        return result
    }
}
