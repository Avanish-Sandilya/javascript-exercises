const reverseString = function(str) {
    let solStr="";
    for(let i=str.length-1;i>=0;i--){
        solStr+=str.charAt([i]);
    }

    return solStr;
};

// Do not edit below this line
module.exports = reverseString;
