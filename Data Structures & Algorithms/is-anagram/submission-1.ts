class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const frequency: Record<string, number> = {}

        if (s.length !== t.length) return false

        for (let char of s) {
            if (char in frequency) frequency[char]++
            else frequency[char] = 1
        }

        for (let char of t) {
            if (char in frequency) frequency[char]--
            else return false
        }

        for (let value of Object.values(frequency)) {
            if (value !== 0) return false
        }

        return true
    }
}
