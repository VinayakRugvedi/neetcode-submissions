class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses: number, prerequisites: number[][]): number[] {
        const order = new Set<number>()
        const prereqMap = new Array(numCourses).fill(null).map(() => [])
        prerequisites.forEach(([a, b]) => {
            prereqMap[a].push(b)
        })
        const visited = {}

        function canCompleteCourse(course) {
            if (prereqMap[course].length === 0) {
                order.add(course)
                return true
            }

            visited[course] = true
            for (let i = 0; i < prereqMap[course].length; i++) {
                const prereqCourse = prereqMap[course][i]
                if (prereqCourse in visited) return false
                if (!canCompleteCourse(prereqCourse)) return false
            }

            prereqMap[course].forEach((prereq) => order.add(prereq));
            order.add(course)
            prereqMap[course] = []
            delete visited[course]
            return true
        }

        for (let i = 0; i < numCourses; i++) {
            console.log(i, canCompleteCourse(i)
            )
            if (!canCompleteCourse(i)) return []
        }

        return [...order]
    }
}
