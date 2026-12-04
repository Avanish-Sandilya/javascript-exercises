const sumAll = function(lowerLimit,upperLimit) {

    let sol=0;

    if(!Number.isInteger(lowerLimit)||lowerLimit<0 || !Number.isInteger(upperLimit)){
        return "ERROR";
    }

    if(lowerLimit<upperLimit){
        for(let i=lowerLimit;i<=upperLimit;i++){
        sol+=i;
    }
    }else{
         for(let i=upperLimit;i<=lowerLimit;i++){
         sol+=i;
    } 
    }

    

    return sol;
};

// Do not edit below this line
module.exports = sumAll;
