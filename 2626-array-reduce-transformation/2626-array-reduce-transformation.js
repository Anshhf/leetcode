/**
 * @param {number[]} nums
 * @param {Function} fn
 * @param {number} init
 * @return {number}
 */
var reduce = function(nums, fn, init) {
    let fa=init
    for(let i=0;i<nums.length;i++){
       fa= fn(fa,nums[i])
    }
    return fa
};