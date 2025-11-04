/* Titulo: Energy
Autor: Julian
Fecha: 23 de septiembre 2025*/

let energy;
let mass = 20;
const gravity = 9.81;
let hightString;
let hight = 0;
let totalEnergy = 0;
let count = 0;

while (hight>=0) {
    hightString = prompt('Enter a hight');
    hight = parseInt(hightString)
    if (hight>=0) {
        energy = mass * gravity * hight;
        totalEnergy = totalEnergy+energy;
        count++;
    } 
}

console.log('Total calcutales: '+count);
console.log('Total energy: '+totalEnergy);

