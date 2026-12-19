class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        s = s.trim().toLowerCase().replace(/[^a-zA-Z0-9]+/g, "")
        let low = 0, high = s.length - 1


        while (low <= high) {
            if (s[low] !== s[high]) return false
            low++
            high--
        }

        return true
    }
}
