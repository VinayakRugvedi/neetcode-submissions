class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target: number, position: number[], speed: number[]): number {
        const pairs = []

        for (let index = 0; index < position.length; index++) {
            pairs.push([position[index], speed[index]])
        }

        const order = pairs.sort((itemA, itemB) => itemA[0] - itemB[0])
        const stack = []

        console.log(order)

        for (let index = order.length - 1; index >= 0; index--) {
            const time = (target - order[index][0]) / order[index][1]
            if (stack.length >= 1 && time > stack[stack.length - 1][1]) stack.push([order[index][0], time])
            else if (stack.length === 0) stack.push([order[index][0], time])
        }

        return stack.length
    }
}
