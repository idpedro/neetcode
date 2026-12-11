class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        if(nums.length == 0 ) return 0
        const setNum = new Set(nums)
        let result = 0
        for(let i = 0; i<nums.length;i++){
            if(!setNum.has(nums[i] - 1)){
                let num = nums[i]+1
                let currentCount = 1
                while(setNum.has(num)){
                    currentCount++
                    num++
                }
                result = Math.max(currentCount,result)
            }

        }
        return result
    }
}
