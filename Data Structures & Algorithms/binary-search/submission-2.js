class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let l = nums.length-1 
        let r = 0 
        while(r <= l){ 
            const mid =  Math.floor((l+r)/2)
            if(nums[mid] === target)
                return mid
            if(nums[mid] > target){
                l = mid - 1
            }
            if(nums[mid] < target){
                r = mid + 1
            }

        }
        return -1

    }
}
