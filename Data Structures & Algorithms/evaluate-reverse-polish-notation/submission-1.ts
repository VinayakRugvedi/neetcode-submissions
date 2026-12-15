class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
        // Its confirmed that the tokens represent a valid arithmetic expression
        const stack = []

        for (let item of tokens) {
            if (item === "+") {
                const operandTwo = stack.pop()
                const operandOne = stack.pop()
                stack.push(Number(operandOne) + Number(operandTwo))
            } else if (item === "-") {
                const operandTwo = stack.pop()
                const operandOne = stack.pop()
                stack.push(operandOne - operandTwo)
            } else if (item === "*") {
                const operandTwo = stack.pop()
                const operandOne = stack.pop()
                stack.push(operandOne * operandTwo)
            } else if (item === "/") {
                const operandTwo = stack.pop()
                const operandOne = stack.pop()
                stack.push(Math.trunc(operandOne / operandTwo))
            } else stack.push(item)
        }

        return stack.pop()
    }
}
