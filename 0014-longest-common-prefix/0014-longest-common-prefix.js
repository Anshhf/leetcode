/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {
    let pr=strs[0]
    for(let i=1;i<strs.length;i++){
        while(!strs[i].startsWith(pr)){
        pr=pr.slice(0,-1)

        }
    }
    return pr
};