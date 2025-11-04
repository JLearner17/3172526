/* Titulo: Friction
Autor: Julian
Fecha: 22 de septiembre 2025*/

let coefficient = 5;
let mass = 7;
let acceleration = 5;
let force = mass*acceleration;
let friction = coefficient*force;

if (friction>50) {
    console.log('Friction is high');
} {
    console.log('Friction is low');
}