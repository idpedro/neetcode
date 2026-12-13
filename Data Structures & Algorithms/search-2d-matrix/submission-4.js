class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        const size=matrix[0].length
        let arrIndex = 0
        let start=0,end=size-1
        if(matrix.length>1)
        while(true){
            if(matrix[arrIndex] === undefined) return false
            const vEnd=matrix[arrIndex][end]
            if(arrIndex >= matrix.length){
                return false
            }
            if(target <= vEnd  ){
                break
            }
            arrIndex++ 

        }
        do {
            if(matrix[arrIndex] === undefined) return false
            const vStart=matrix[arrIndex][start]
            const vEnd=matrix[arrIndex][end]
            console.log(vStart,vEnd)
            
            if(target === vStart || target === vEnd){
                return true
            }
            if(target > vStart) start++
            if(target < vEnd) end--
        } while(start < end)

        return false 
    }
}
