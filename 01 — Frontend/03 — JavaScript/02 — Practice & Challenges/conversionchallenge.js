let degFahrenheit = 100;
let degCelsius = (degFahrenheit - 32) * (5 / 9);
let degFahrenheitConverted = (degCelsius * 9 / 5) + 32;
let miles = 100;
let kilometers = miles * 1.60934;
let milesConverted = kilometers / 1.60934;

console.log(degFahrenheit + ' is equal to ' + degCelsius + '.');
console.log(degCelsius + ' is equal to ' + degFahrenheitConverted + '.');
console.log(miles + ' is equal to ' + kilometers + '.');
console.log(kilometers + ' is equal to ' + milesConverted + '.');