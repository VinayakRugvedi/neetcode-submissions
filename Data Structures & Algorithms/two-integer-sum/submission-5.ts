class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const remaining = {}

        for (let index = 0; index < nums.length; index++) {
            const diff = target - nums[index]
            remaining[diff] = index
        }

        for (let index = 0; index < nums.length; index++) {
            if (nums[index] in remaining && index != remaining[nums[index]]) {
                return [index, remaining[nums[index]]]
            }
        }
    }
}
