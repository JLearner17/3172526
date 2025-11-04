/* Titulo: 02-tablas
Autor: Julian
Fecha: 24 de septiembre 2025*/

let mult = 9;
let tab = 1;
let result;
let odd, even;

while (tab<=5) {
    result = mult*tab;
    if (result%2 == 0) {
        oddEven = 'odd'
    } else {
        oddEven = 'even'
    }
    console.log(mult+ 'x'+ tab+' = '+result + ' - '+ oddEven);
    tab = tab +1
}
