class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const stack = []

        for (let char of s) {
            if (char === '(' || char === '{' || char === "[") stack.push(char)
            else if (char === ')') {
                const popped = stack.pop()
                if (popped !== '(') return false
            } else if (char === '}') {
                const popped = stack.pop()
                if (popped !== '{') return false
            } else if (char === ']') {
                const popped = stack.pop()
                if (popped !== '[') return false
            }
        }

        return stack.length === 0 ? true : false
    }
}
