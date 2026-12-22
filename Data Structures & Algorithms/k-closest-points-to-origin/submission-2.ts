class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points: number[][], k: number): number[][] {
        const maxHeap = new MaxPriorityQueue()
        const mapping = {}

        points.forEach(point => {

            const [x, y] = point
            const distance = Math.sqrt(x ** 2 + y ** 2)

            if (distance in mapping) mapping[distance].push(point)
            else mapping[distance] = [point]

            maxHeap.enqueue(distance)
        })

        while (maxHeap.size() > k) {
            maxHeap.dequeue()
        }

        const result = []
        while (maxHeap.size() > 0) {
            const distance = maxHeap.dequeue()
            if (distance in mapping) {
                result.push(...mapping[distance])
                delete mapping[distance]
            }
            if (result.length === k) break
        }

        return result
    }
}
