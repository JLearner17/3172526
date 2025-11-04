/* Titulo: Work
Autor: Julian
Fecha: 23 de septiembre 2025*/

let work;
let force = 10;
let distanceString;
let distance = 0;
let totalWork = 0;
let count = 0;
9
console.log('Force: '+force);

while (distance >= 0) {
    distanceString = prompt('Enter a distance: ');
    distance = parseInt(distanceString);
    
    if (distance>=0) {
        work = force * distance;
        console.log('Work: '+work);
        totalWork = totalWork + work;
        count++;
    } 
}

console.log('Total calculates: '+count);
console.log('Total work: '+totalWork);
