/* Titulo: Movement
Autor: Julian
Fecha: 23 de septiembre 2025*/

let forceString;
let force = 1;
let acceleration;
let mass = 5;
let speed;
let time = 1;
let distance;
let totalDistance = 0;

if (force === 0) {
	console.log("Repose");
} else {
	acceleration = force * mass;
	speed = acceleration * 1;
	distance = speed * 1;
	totalDistance = totalDistance + distance;
	while (force != 0) {
		forceString = prompt("Enter a force");
		force = parseInt(forceString);
		if (force != 0) {
			acceleration = force * mass;
			speed = acceleration * 1;
			distance = speed * 1;
			totalDistance = totalDistance + distance;
			time++;
		}
	}
}

console.log("Seconds in movement: " + time);
console.log("Total distance: " + totalDistance);
