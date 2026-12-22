class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    findKthLargest(nums: number[], k: number): number {
        const minHeap = new MinPriorityQueue()

        nums.forEach(num => {
            minHeap.enqueue(num)
            if (minHeap.size() > k) minHeap.dequeue()
        })

        return minHeap.front() 
    }
}
