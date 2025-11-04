/* Tabla del 1 al 9
Autor: Julian
*/

let tablaMatriz = [
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    []
];

let mult;
let iterationOne;
let iterationTwo;

for (iterationOne = 0; iterationOne<tablaMatriz.length;iterationOne++) {
    for (iterationTwo = 1; iterationTwo<=10;iterationTwo++) {
        mult = iterationOne * iterationTwo;
        tablaMatriz[iterationOne].push(mult);
    }
}

console.log(tablaMatriz);

for (iterationOne = 1; iterationOne < tablaMatriz.length; iterationOne++ ) {
    console.log(`\nTabla del ${iterationOne}`);
	for (iterationTwo = 0; iterationTwo<tablaMatriz[iterationOne].length; iterationTwo++) {
		console.log(`${iterationOne} x ${iterationTwo + 1} = ${tablaMatriz[iterationOne][iterationTwo]}`);
	}
}
