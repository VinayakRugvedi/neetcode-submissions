class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        const result = new Array(temperatures.length).fill(0)
        const stack: [number, number][] = []

        for (let index = 0; index < temperatures.length; index++) {
            const value = temperatures[index]
            while (stack.length > 0 && value > stack[stack.length - 1][0]) {
                const popped = stack.pop()
                result[popped[1]] = index - popped[1]
            }
            stack.push([value, index])
        }

        return result
    }
}
