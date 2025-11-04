/* Titulo: Force-for
Autor: Julian
Fecha: 25 de septiembre 2025*/

let calculations = prompt('How many calculations do you want to do?');
let mass, acceleration, force;
let iteration;

for (iteration = 0; iteration<calculations; iteration++) {
    mass = prompt('Enter a mass');
    acceleration = prompt('Enter a acceleration');
    force = mass*acceleration;
    console.log(force);
}