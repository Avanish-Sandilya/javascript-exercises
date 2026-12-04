const convertToCelsius = function(temp) {

  let sol = (temp-32)*(5/9);

  return Number(sol.toFixed(1));

};

const convertToFahrenheit = function(temp) {

  let sol = (temp* (9/5))+32;
  return Number(sol.toFixed(1));

};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
