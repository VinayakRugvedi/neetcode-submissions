class Solution {
    /**
     * @param {character[]} tasks
     * @param {number} n
     * @return {number}
     */
    leastInterval(tasks: string[], n: number): number {
        const frequency = {}
        tasks.forEach(task => {
            frequency[task] ? frequency[task]++ : frequency[task] = 1
        })

        const maxHeap = new MaxPriorityQueue()
        Object.values(frequency).forEach(count => maxHeap.enqueue(count))
        const q = []
        let time = 0

        while (maxHeap.size() > 0 || q.length > 0) {
            time += 1

            if (maxHeap.size()) {
                const remaining = maxHeap.dequeue() - 1
                if (remaining > 0) {
                    q.push([remaining, time + n])
                }
            }

            if (q.length > 0 && q[0][1] === time) {
                const task = q.shift()
                maxHeap.enqueue(task[0])
            }
        }

        return time
    }
}
