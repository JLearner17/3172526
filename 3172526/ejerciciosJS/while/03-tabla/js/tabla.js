/* Titulo: 03-Tabla
Autor: Julian
Fecha: 24 de septiembre 2025*/

let numberOne = 1;
let numberTwo = 1;
let result;
let cont1 = 0;
let cont2 = 0;
let value;

while (numberOne <= 5) {
  numberTwo=1;
  while (numberTwo <= 5) {
    result = numberOne * numberTwo;
    if (result % 2 == 0) {
      value = "buzz";
      cont1++
    } else {
      value = "bazz";
      cont2++
    }
    console.log(`${numberOne} * ${numberTwo} = ${result} ${value}`);
    numberTwo++;
  }
  numberOne++;
}

console.log(`Numero de pares: ${cont1}`);
console.log(`Numero de impares: ${cont2}`);