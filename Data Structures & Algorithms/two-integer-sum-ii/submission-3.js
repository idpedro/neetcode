class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let r = 0 , l = numbers.length-1
        while(l>r){
            const sum = numbers[r] + numbers[l] // 1+3
            if(sum === target)
                return [r+1,l+1]
            if(sum > target)
                l--
            if(sum < target)
                r++
        }   

        return [-1,-1]

    }
}
