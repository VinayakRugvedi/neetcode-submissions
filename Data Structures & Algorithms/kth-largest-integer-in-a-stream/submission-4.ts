// const { MinPriorityQueue } = require('@datastructures-js/priority-queue');

class KthLargest {
    private k: number
    private minHeap: MinPriorityQueue
    /**
     * @param {number} k
     * @param {number[]} nums
     */
    constructor(k: number, nums: number[]) {
        this.k = k
        this.minHeap = new MinPriorityQueue()

        nums.forEach(num => this.minHeap.enqueue(num))
        while (this.minHeap.size() > k) {
            this.minHeap.dequeue()
        }

    }

    /**
     * @param {number} val
     * @return {number}
     */
    add(val: number): number {
        this.minHeap.enqueue(val)
        if (this.minHeap.size() > this.k) {
            this.minHeap.dequeue()
        }
        return this.minHeap.front()

    }
}
