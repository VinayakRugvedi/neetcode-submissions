class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const groups = {}

        for (let string of strs) {
            const array = new Array(26).fill(0)
            for (let char of string) {
                const index = char.charCodeAt(0) - "a".charCodeAt(0)
                array[index]++
            }

            groups[array.toString()] ? groups[array.toString()].push(string) : groups[array.toString()] = [string]
        }

        return Object.values(groups)
    }
}
