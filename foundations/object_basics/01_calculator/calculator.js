const add = function(one,two) {
	return one+two;
};

const subtract = function(first,second) {
	return first-second;
};

const sum = function(arr) {
  if(arr.length===0){
    return 0;
  }
	const allSum = arr.reduce((acc,curr)=>acc+curr);
  return allSum;
};

const multiply = function(arr) {
  return arr.reduce((total,current)=>total*=current,1)
};

const power = function(a,b) {
	return a**b;
};

const factorial = function(num) {
  if(num ===0||num===1){
    return 1;
  }

  let total=1;
  for(let i=1;i<=num;i++){
    total*=i;
  }

  return total;

};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
