class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const result = []
        let count = k
        const frequency: Record<number, number> = {}
        const counts = new Array(nums.length + 1).fill(null)

        for (const num of nums) {
            if (num in frequency) frequency[num] += 1
            else frequency[num] = 1
        }


        for (const [key, value] of Object.entries(frequency)) {
            counts[value] ? counts[value].push(Number(key)) : counts[value] = [Number(key)]
        }

        for (let index = counts.length - 1; index > 0; index--) {
            if (count === 0) break
            if (counts[index]) {
                result.push(...counts[index])
                count -= counts[index].length
            }
        }

        return result
    }
}
