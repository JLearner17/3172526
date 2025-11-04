/* Ejercicio: operaciones aritméticas
   Fecha: 20 de septiembre 2025
   Autor: Julian*/

// Declarar
let numberOne;
let numberTwo;

let result;

function addition(numberOne, numberTwo) {
   result = numberOne+numberTwo;
   return result;
}
function subtraction(numberOne, numberTwo) {
   result = numberOne-numberTwo;
   return result;
}
function division(numberOne, numberTwo) {
   result = numberOne/numberTwo;
   return result;
}
function multiplication(numberOne, numberTwo) {
   result = numberOne*numberTwo;
   return result;
}

console.log(addition(2,3));
console.log(subtraction(2,3));
console.log(division(2,3));
console.log(multiplication(2,3));