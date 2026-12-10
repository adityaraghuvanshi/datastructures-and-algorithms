// class Solution{

//      hasDuplicate(nums){
//         let numsArray=new Set(nums);
//         if(nums.length===numsArray.size){
//             return false;
//         }else{
//             return true;
//         }
//     }
// }


class Solution{
    hasDuplicate(nums){
        let seen={};
        for(let num of nums){
            if(seen[num]) return true;
            seen[num]=true;            
        }
        return false;
    }
}