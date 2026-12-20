class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let maxProfit = 0, buyPointer = 0, sellPointer = 1

        while (sellPointer <= prices.length - 1) {
            if (prices[sellPointer] < prices[buyPointer]) {
                buyPointer = sellPointer
            } else {
                maxProfit = Math.max(prices[sellPointer] - prices[buyPointer], maxProfit)
            }

            sellPointer++
        }

        return maxProfit
    }
}
