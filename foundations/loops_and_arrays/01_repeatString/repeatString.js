const repeatString = function(str,numberOfTimes) {
    let solString="";

    if(numberOfTimes<0){
        return "ERROR"
    }

    for(let i=0;i<numberOfTimes;i++){
        solString+=str;
    }

    return solString;
};

// Do not edit below this line
module.exports = repeatString;
