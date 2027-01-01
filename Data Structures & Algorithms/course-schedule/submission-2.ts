class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses: number, prerequisites: number[][]): boolean {
        const prereqMap = new Array(numCourses).fill(null).map(() => [])
        prerequisites.forEach(([a, b]) => prereqMap[a].push(b))
        const visited = {}

        function canCompleteCourse(course) {
            // if (course in visited) return false
            if (prereqMap[course].length === 0) return true

            visited[course] = true
            for (let i = 0; i < prereqMap[course].length; i++) {
                if (prereqMap[course][i] in visited) return false
                if (!canCompleteCourse(prereqMap[course][i])) return false
            }

            delete visited[course]
            prereqMap[course] = []
            return true
        }

        for (let i = 0; i < numCourses; i++) {
            if (!canCompleteCourse(i)) return false
        }

        return true
    }
}
