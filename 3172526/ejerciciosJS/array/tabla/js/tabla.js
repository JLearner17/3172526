/* Generate
    Autor: Julian
    Fecha: 29-09-2025
*/

let tablaArray = [];
let number;
let mult;

for (number = 1; number<=10; number++) {
    mult = number * 2;
    tablaArray.push(mult);
    console.log(`2 x ${number} = ${mult}`);
}
console.log(tablaArray);
