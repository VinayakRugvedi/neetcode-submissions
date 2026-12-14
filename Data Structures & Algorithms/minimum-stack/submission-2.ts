class MinStack {
    stack: number[]
    minimums: number[]

    constructor() {
        this.stack = []
        this.minimums = []
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        this.stack.push(val)
        if (this.minimums.length === 0) this.minimums.push(val)
        else if (val <= this.minimums[this.minimums.length - 1]) this.minimums.push(val)
    }

    /**
     * @return {void}
     */
    pop(): void {
        const popped = this.stack.pop()
        if (this.minimums.length > 0 && popped === this.minimums[this.minimums.length - 1]) {
            this.minimums.pop()
        }
    }

    /**
     * @return {number}
     */
    top(): number {
        const stackSize = this.stack.length
        return this.stack[stackSize - 1]
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.minimums[this.minimums.length - 1]
    }
}
