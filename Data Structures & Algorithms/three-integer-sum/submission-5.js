class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        // array de interos
        // retornar os 3 indices quando a somas forem igual a zero 
        // os indices são todos diferentes
        const results = []
        nums.sort((a,b)=>a-b)
        for( let i =0; i< nums.length -1;i++){
            if(i>0 && nums[i] === nums[i-1]) continue
            let j=i+1, k = nums.length -1
            while(j<k && j != k) {
                const sum = nums[i]+nums[j]+nums[k]
                if(sum === 0) {
                    results.push([nums[i],nums[j],nums[k]])
                     while (j < k && nums[j] === nums[j + 1]) j++
                     while (j < k && nums[k] === nums[k - 1]) k--
                    j++
                    k--
                }
                else if (sum > 0){
                    k--
                }
                else j++
            }
        }
        
        return results

    }
}
