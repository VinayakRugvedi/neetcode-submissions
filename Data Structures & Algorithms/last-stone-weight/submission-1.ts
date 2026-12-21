class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones: number[]): number {
        const maxHeap = new MaxPriorityQueue()
        stones.forEach(stone => maxHeap.enqueue(stone))

        while (maxHeap.size() >= 2) {
            const y = maxHeap.dequeue()
            const x = maxHeap.dequeue()

            if (x < y) {
                const newWeight = y - x
                maxHeap.enqueue(newWeight)
            }
        }

        return maxHeap.size() === 1 ? maxHeap.front() : 0
    }
}
