/*Titulo: Friction
Autor: Julian
Fecha: 25 de septiembre 2025*/

let coefficient;
let mass;
let force;
let count;
let operations = prompt ('cuantas operaciones desea realizar')
let gravity = 9.8;
let friction;

for (count= 0; count < operations; count++){
	coeficent = prompt ('Enter de coefficient');
	mass = prompt ('ingrese la masa');
	force = (mass * gravity)
	friction = coeficent * force
	console.log ('The force is: ' + force)
	console.log ('The friction is: ' + friction)
}