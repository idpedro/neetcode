class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let sanitizedString = s.toLocaleLowerCase().replaceAll(/[^a-z0-9]*/gi,"")
        let start = 0 
        let end = sanitizedString.length-1
        let result = sanitizedString[start] === sanitizedString[end]
        while(result && end > start ) { 
            start++
            end--
            result = sanitizedString[start] === sanitizedString[end]
         }

        return result

    }
}
