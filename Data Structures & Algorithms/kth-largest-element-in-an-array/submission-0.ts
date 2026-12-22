class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    findKthLargest(nums: number[], k: number): number {
        const maxHeap = new MaxPriorityQueue()

        nums.forEach(num => maxHeap.enqueue(num))
        while (maxHeap.size() > (nums.length - k + 1)) maxHeap.dequeue()

        return maxHeap.front() 
    }
}
