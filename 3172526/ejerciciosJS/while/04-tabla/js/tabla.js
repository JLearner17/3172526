/* Titulo: 04-Tabla
Autor: Julian
Fecha: 24 de septiembre 2025*/

let mult = 0;
let number = 1;
let result;
let countMFifty = 0;
let countTenTwenty = 0;
let countTwentyFifty = 0;

while (number < 12) {
  number = number + 1;
  mult = 0;
  while (mult < 10) {
    mult = mult + 1;
    result = number * mult;
    if (result >= 10 && result < 20) {
      countTenTwenty = countTenTwenty + 1;
    } else if (result >= 20 && result < 50) {
      countTwentyFifty = countTwentyFifty + 1;
    } else if (result >= 50) {
      countMFifty = countMFifty + 1;
    }
    console.log(number + "x" + mult + "=" + result);
  }
}

console.log("Resultados entre 10 y 20: " + countTenTwenty);
console.log("Resultados entre 20 y 50: " + countTwentyFifty);
console.log("Resultados mayores de 50: " + countMFifty);
