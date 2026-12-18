class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const frequency: Record<string, number> = {}

        if (s.length !== t.length) return false

        for (let index = 0; index < s.length; index++) {
            frequency[s[index]] = (frequency[s[index]] || 0) + 1
            frequency[t[index]] = (frequency[t[index]] || 0) - 1
        }

        for (let value of Object.values(frequency)) {
            if (value !== 0) return false
        }

        return true
    }
}
