const palindromes = function (str) {

    function isAlphabet(character){
        return /[a-z0-9]/i.test(character);
    }
    const arr = [...str].filter(isAlphabet);

    let i=0;
    let j = arr.length-1;

    while(j>i){
        if(arr[j].toLowerCase()!==arr[i].toLowerCase()){
            return false;
        }
        j--;
        i++;
    }

    return true;


};

// Do not edit below this line
module.exports = palindromes;
