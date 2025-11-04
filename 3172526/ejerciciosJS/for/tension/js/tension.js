/*Titulo: Tension
Autor: Julian
Fecha: 25 de septiembre 2025*/


let tension;
let mass;
const gravity = 9.81;
let objects = prompt('Enter the number of objects');
let iteration;

for (iteration = 0; iteration<objects; iteration++) {
    mass = prompt('Enter a mass');
    tension = mass*gravity;
    console.log(tension);
}
