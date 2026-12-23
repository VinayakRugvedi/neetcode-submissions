class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {
        let low = 0, high = nums.length - 1
        let min = nums[0]

        while (low <= high) {
            if (nums[low] <= nums[high]) {
                min = Math.min(min, nums[low])
                break
            }

            const mid = Math.floor((low + high) / 2)
            min = Math.min(min, nums[mid])
            if (nums[low] <= nums[mid]) low = mid + 1
            else high = mid - 1
        }

        return min
    }
}
