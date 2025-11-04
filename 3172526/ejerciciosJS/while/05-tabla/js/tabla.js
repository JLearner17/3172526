/* Titulo: 04-Tabla
Autor: Julian
Fecha: 24 de septiembre 2025*/

let mult = 0;
let number = 0;
let result;
let value;
let evenCount = 0; 
let oddCount = 0;  

while (number<5) {

    number = number + 1
    mult = 0
    console.log("Tabla del " + number);
    console.log("----------------");

    while (mult<10) {
        mult = mult + 1
        result = number * mult
        if (result%2==0) {
            value='par'
            evenCount = evenCount + 1;
        } else {
            value='impar'
            oddCount = oddCount + 1;
        }
        console.log(number + " x " + mult + " = " + result + " , " + value);

    }
}

console.log("Total de numeros pares: " + evenCount);
console.log("Total de numeros impares: " + oddCount);
